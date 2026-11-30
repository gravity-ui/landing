import type {SubmissionDraft} from '../../lib/submissionValidation';

export interface ThemeSubmitProps {
    draft: SubmissionDraft | null;
    needsThemeConfirmation: boolean;
    onConfirmTheme: () => void;
    onUpdateDraft: (draft: SubmissionDraft) => void;
    onDiscardDraft: () => void;
    isOpen: boolean;
    onClose: () => void;
    onDone: (pullRequestUrl: string) => void;
    onCreateTheme: () => void;
}
