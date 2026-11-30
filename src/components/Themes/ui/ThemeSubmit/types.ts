import type {SubmissionDraft} from '../../lib/submissionValidation';

export interface SubmittedTheme {
    url: string;
    theme: string;
}

export interface ThemeSubmitProps {
    draft: SubmissionDraft | null;
    needsThemeConfirmation: boolean;
    onConfirmTheme: () => void;
    onUpdateDraft: (draft: SubmissionDraft) => void;
    onDiscardDraft: () => void;
    isOpen: boolean;
    onClose: () => void;
    onSubmitted: (result: SubmittedTheme) => void;
    onCreateTheme: () => void;
}
