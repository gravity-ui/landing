import {SubmissionMetadataError, SubmissionValidationError} from '@gravity-ui/themes/validation';

import {ExistingSubmissionConflict, ForkOutdatedError} from './github-pr';
import {UserSessionExpiredError} from './oauth';
import {ThemeNameTakenError} from './submit';
import type {SubmissionFailure} from './types';

// Status, endpoint and message of a failed GitHub call. Request headers (and the token in
// them) are never included.
function describeError(error: unknown) {
    if (!(error instanceof Error)) {
        return 'unknown';
    }
    const {status, request} = error as Error & {
        status?: number;
        request?: {method?: string; url?: string};
    };
    const endpoint = request?.method && request.url ? ` ${request.method} ${request.url}` : '';
    const message = error.message.replace(/\s+/g, ' ').slice(0, 300);
    return `${error.name}${status ? ` ${status}` : ''}${endpoint}: ${message}`;
}

export function submissionError(error: unknown): SubmissionFailure {
    if (error instanceof ExistingSubmissionConflict) {
        return {
            code: 'name-taken',
            fields: {name: 'name-taken'},
            existingPullRequestUrl: error.pullRequestUrl,
        };
    }
    if (error instanceof ForkOutdatedError) {
        return {code: 'fork-outdated', forkUrl: error.forkUrl};
    }
    if (error instanceof ThemeNameTakenError) {
        return {code: 'name-taken'};
    }
    if (error instanceof SubmissionMetadataError) {
        return {code: 'invalid-metadata', fields: error.fields};
    }
    if (error instanceof SubmissionValidationError) {
        return {code: 'invalid'};
    }
    if (error instanceof UserSessionExpiredError) {
        return {code: 'session-expired'};
    }
    // Unexpected failures reach the user as a generic GitHub error; keep the cause for the operators.
    process.stderr.write(`Theme submission failed: ${describeError(error)}\n`);
    return {code: 'github'};
}
