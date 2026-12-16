import {SubmissionMetadataError, SubmissionValidationError} from '@gravity-ui/themes/validation';

import {ExistingSubmissionConflict, ForkOutdatedError} from './github-pr';
import {UserSessionExpiredError} from './oauth';
import {ThemeNameTakenError} from './submit';
import type {SubmissionFailure} from './types';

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
    process.stderr.write(
        `Theme submission failed: ${error instanceof Error ? error.name : 'unknown'}\n`,
    );
    return {code: 'github'};
}
