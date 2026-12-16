import type {SubmissionErrorCode as ServerSubmissionErrorCode} from '../../../../api/themes/types';
import type {SubmissionDraft} from '../../lib/submissionValidation';
import type {SubmittedTheme} from '../../lib/themeCreatorPersistence';

export type SubmissionErrorCode = ServerSubmissionErrorCode | 'sign-in' | 'storage';

export interface ThemeSubmitProps {
    draft: SubmissionDraft | null;
    onUpdateDraft: (draft: SubmissionDraft) => void;
    onDiscardDraft: () => void;
    isOAuthReturn?: boolean;
    onOAuthReturnDone?: () => void;
    onClose: () => void;
    onSubmitted: (result: SubmittedTheme | null) => void;
    onCreateTheme: () => void;
}
