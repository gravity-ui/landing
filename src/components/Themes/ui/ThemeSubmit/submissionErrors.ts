import type {SubmissionErrorCode} from './types';

export const ERROR_KEYS: Record<SubmissionErrorCode, {title: string; message: string}> = {
    // The taken name is explained under the name field.
    'name-taken': {
        title: 'submit_theme_error_metadata_title',
        message: 'submit_theme_error_metadata_message',
    },
    github: {
        title: 'submit_theme_error_github_title',
        message: 'submit_theme_error_github_message',
    },
    invalid: {
        title: 'submit_theme_error_invalid_title',
        message: 'submit_theme_error_invalid_message',
    },
    'invalid-metadata': {
        title: 'submit_theme_error_metadata_title',
        message: 'submit_theme_error_metadata_message',
    },
    storage: {
        title: 'submit_theme_error_storage_title',
        message: 'submit_theme_error_storage_message',
    },
    'sign-in': {
        title: 'submit_theme_error_sign_in_title',
        message: 'submit_theme_error_sign_in_message',
    },
    'fork-outdated': {
        title: 'submit_theme_error_fork_outdated_title',
        message: 'submit_theme_error_fork_outdated_message',
    },
    'session-expired': {
        title: 'submit_theme_error_session_expired_title',
        message: 'submit_theme_error_session_expired_message',
    },
};
