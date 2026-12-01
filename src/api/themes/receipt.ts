import {createHmac, hkdfSync} from 'crypto';

import {SignJWT, jwtVerify} from 'jose';
import type {JWTPayload} from 'jose';

import {DISPATCH_WINDOW_MS} from './config';

const ISSUER = 'gravity-landing/themes';
const LEGACY_AUDIENCE = 'theme-submission';
// Older finalizers always write to job.id and cannot honor the signed branch generation.
const BRANCH_AUDIENCE = 'theme-submission-branch-v2';
export const RECEIPT_TTL_SECONDS = 24 * 60 * 60;

export interface UpstreamState {
    commitSha: string;
    treeSha: string;
}

export interface ThemeJob extends Pick<JWTPayload, 'aud'> {
    version?: 2;
    id: string;
    userId: number;
    createdAt: number;
    dispatchBefore: number;
    themeHash: string;
    previousPr?: number;
    existingPr?: {number: number; themeId: string};
    // A renewed receipt keeps the original branch even when color normalization changes its hash.
    branchKey?: string;
    revision: string;
    repository: string;
    rendererTag: string;
    upstream: UpstreamState;
}
export function submissionBranchKey(job: ThemeJob) {
    return job.branchKey ?? (job.previousPr === undefined ? job.id : job.themeHash);
}

// Only tickets signed for the original audience can reach a UUID-only finalizer.
export function acceptsUuidFinalizer(job: ThemeJob) {
    return job.aud === LEGACY_AUDIENCE;
}

export class ReceiptError extends Error {}

function signingKey(purpose = 'submission-receipt-v1') {
    const secret = process.env.THEMES_SESSION_SECRET;
    if (!secret || secret.length < 32) {
        throw new Error('Invalid THEMES_SESSION_SECRET');
    }
    return new Uint8Array(hkdfSync('sha256', secret, 'gravity-landing-themes', purpose, 32));
}

// The immutable head binds both PNGs. A later renderer may produce different bytes.
export function pullRequestProof(job: ThemeJob, target: string, head: string, sha: string) {
    return createHmac('sha256', signingKey('submission-pr-head-v1'))
        .update(JSON.stringify([job.userId, job.themeHash, target, head, sha]))
        .digest('hex');
}

// A partial finalize can leave only the fork ref. Bind its entire tree and upstream parent.
export function submissionTreeProof(
    job: ThemeJob,
    target: string,
    head: string,
    parent: string,
    tree: string,
    sources: string,
) {
    return createHmac('sha256', signingKey('submission-commit-tree-v1'))
        .update(JSON.stringify([job.userId, job.themeHash, target, head, parent, tree, sources]))
        .digest('hex');
}

export async function signReceipt(job: ThemeJob & {previousPr: number}) {
    return new SignJWT({...job, version: 2})
        .setProtectedHeader({alg: 'HS256', typ: 'JWT'})
        .setIssuer(ISSUER)
        .setAudience(BRANCH_AUDIENCE)
        .setSubject(String(job.userId))
        .setIssuedAt(Math.floor(job.createdAt / 1000))
        .setExpirationTime(Math.floor(job.createdAt / 1000) + RECEIPT_TTL_SECONDS)
        .sign(signingKey());
}

async function readReceiptPayload(receipt: unknown) {
    if (typeof receipt !== 'string' || receipt.length > 4096) {
        throw new ReceiptError('receipt-invalid');
    }
    try {
        const {payload} = await jwtVerify(receipt, signingKey(), {
            algorithms: ['HS256'],
            issuer: ISSUER,
            audience: [LEGACY_AUDIENCE, BRANCH_AUDIENCE],
            typ: 'JWT',
            requiredClaims: ['sub', 'iat', 'exp'],
            maxTokenAge: RECEIPT_TTL_SECONDS,
        });
        return payload;
    } catch (error) {
        throw new ReceiptError(
            error instanceof Error && 'code' in error && error.code === 'ERR_JWT_EXPIRED'
                ? 'receipt-expired'
                : 'receipt-invalid',
        );
    }
}

function hasValidBranchClaims(job: ThemeJob) {
    return (
        (job.version === undefined || (job.version === 2 && job.previousPr !== undefined)) &&
        (job.existingPr === undefined ||
            (job.version === 2 &&
                Number.isSafeInteger(job.existingPr?.number) &&
                job.existingPr.number > 0 &&
                typeof job.existingPr.themeId === 'string' &&
                /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(job.existingPr.themeId))) &&
        (job.branchKey === undefined ||
            (job.version === 2 &&
                typeof job.branchKey === 'string' &&
                /^(?:[a-f0-9-]{36}|[a-f0-9]{64})$/.test(job.branchKey))) &&
        (job.previousPr === undefined ||
            (Number.isSafeInteger(job.previousPr) && job.previousPr >= 0))
    );
}

function isReceiptJobValid(job: ThemeJob, payload: JWTPayload) {
    return (
        /^[a-f0-9-]{36}$/.test(job.id) &&
        /^[a-f0-9]{64}$/.test(job.themeHash) &&
        hasValidBranchClaims(job) &&
        /^[a-f0-9]{40}$/.test(job.revision) &&
        Number.isSafeInteger(job.createdAt) &&
        Number.isSafeInteger(job.dispatchBefore) &&
        job.dispatchBefore === job.createdAt + DISPATCH_WINDOW_MS &&
        payload.iat === Math.floor(job.createdAt / 1000) &&
        payload.exp === payload.iat + RECEIPT_TTL_SECONDS &&
        /^[a-f0-9]{40}$/.test(job.upstream?.commitSha) &&
        /^[a-f0-9]{40}$/.test(job.upstream?.treeSha) &&
        typeof job.repository === 'string' &&
        typeof job.rendererTag === 'string'
    );
}

export async function verifyReceipt(receipt: unknown, userId: number): Promise<ThemeJob> {
    const payload = await readReceiptPayload(receipt);
    if (!Number.isSafeInteger(userId) || userId <= 0) {
        throw new ReceiptError('receipt-owner');
    }
    if (payload.sub !== String(userId) || payload.userId !== userId) {
        throw new ReceiptError('receipt-owner');
    }
    const job = payload as unknown as ThemeJob;
    if (!isReceiptJobValid(job, payload)) {
        throw new ReceiptError('receipt-invalid');
    }
    return job;
}
