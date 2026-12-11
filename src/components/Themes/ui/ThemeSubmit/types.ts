import type {SubmissionErrorCode as ServerSubmissionErrorCode} from '../../../../api/themes/types';
import type {SubmissionDraft} from '../../lib/submissionValidation';

// 'run-invalid' is recovered by the polling loop and never shown.
export type SubmissionErrorCode =
    | Exclude<ServerSubmissionErrorCode, 'run-invalid'>
    | 'sign-in'
    | 'storage'
    | 'other-submission';

export interface SubmittedTheme {
    url: string;
    theme: string;
}

export interface ThemeSubmitProps {
    draft: SubmissionDraft | null;
    onUpdateDraft: (draft: SubmissionDraft) => void;
    onDiscardDraft: () => void;
    isOpen: boolean;
    isOAuthReturn?: boolean;
    onOAuthReturnDone?: () => void;
    onClose: () => void;
    onSubmitted: (result: SubmittedTheme | null) => void;
    onCreateTheme: () => void;
}
