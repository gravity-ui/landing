import type {SubmissionFieldErrors as BaseSubmissionFieldErrors} from '@gravity-ui/themes/draft';

import type {ThemeMetadata, ThemePayload} from '../../components/Themes/gallery/schema';

export type {SubmissionDraft} from '@gravity-ui/themes/draft';

export const MAX_TAGS = 3;

export interface ThemeInput {
    metadata: ThemeMetadata;
    payload: ThemePayload;
}

export type SubmissionFieldErrors = Omit<BaseSubmissionFieldErrors, 'name'> & {
    name?: BaseSubmissionFieldErrors['name'] | 'name-taken';
};

export type SubmissionErrorCode =
    | 'name-taken'
    | 'github'
    | 'invalid'
    | 'invalid-metadata'
    | 'fork-outdated'
    | 'session-expired';

export interface SubmissionFailure {
    code: SubmissionErrorCode;
    forkUrl?: string;
    existingPullRequestUrl?: string;
    fields?: SubmissionFieldErrors;
}

export const SUBMIT_RETURN_PARAM = 'submitTheme';
// Added to the return path when GitHub let the user in but the token exchange failed.
export const SIGN_IN_FAILED_PARAM = 'signInFailed';
