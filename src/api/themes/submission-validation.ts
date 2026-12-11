import {buildThemeMetadata, validateThemePayload} from './gallery-files';
import {isThemeNameTaken, readUpstreamState} from './github-pr';
import {validatedJobPayload} from './job-input';
import {
    UserSessionExpiredError,
    createUserOctokit,
    fetchGithubProfile,
    getErrorStatus,
} from './oauth';
import type {ThemeJob} from './receipt';
import {ReceiptError, verifyReceipt} from './receipt';
import type {ThemeInput} from './types';

export class ThemeNameTakenError extends Error {}

// Submit reads a fresh upstream snapshot. No writes or rate-limit slots.
export async function validateThemeSubmission(token: string, body: unknown) {
    const request = (body ?? {}) as {
        meta?: unknown;
        theme?: unknown;
        receipt?: unknown;
        input?: ThemeInput;
    };
    const octokit = createUserOctokit(token);
    try {
        const profile = await fetchGithubProfile(octokit);
        const {receipt, input} = request;
        let submission: ThemeInput;
        let priorJob: ThemeJob | undefined;
        if (receipt === undefined) {
            submission = {
                metadata: buildThemeMetadata(request.meta, profile),
                payload: validateThemePayload(request.theme),
            };
        } else {
            const job = await verifyReceipt(receipt, profile.id);
            const payload = input && validatedJobPayload(input, job.themeHash);
            if (!input || !payload) {
                throw new ReceiptError('receipt-input');
            }
            submission = {metadata: input.metadata, payload};
            priorJob = job;
        }
        const {metadata, payload} = submission;
        const upstreamState = await readUpstreamState(octokit);
        if (await isThemeNameTaken(octokit, upstreamState, metadata)) {
            throw new ThemeNameTakenError();
        }
        return {octokit, profile, metadata, payload, upstreamState, priorJob};
    } catch (error) {
        if (getErrorStatus(error) === 401) {
            throw new UserSessionExpiredError();
        }
        throw error;
    }
}
