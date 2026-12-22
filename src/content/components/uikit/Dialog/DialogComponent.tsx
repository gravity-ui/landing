import {Button, Dialog} from '@gravity-ui/uikit-v8';
import type {DialogFooterProps, DialogProps} from '@gravity-ui/uikit-v8';
import React from 'react';

type DialogComponentProps = Pick<
    DialogProps,
    'maxWidth' | 'hasCloseButton' | 'disableOutsideClick' | 'disableEscapeKeyDown'
> &
    Pick<DialogFooterProps, 'showError'> & {
        showDescription: boolean;
        description: string;
        mainButton: boolean;
        secondButton: boolean;
        additionalButton: boolean;
    };

export const DialogComponent = ({
    showDescription,
    description,
    mainButton,
    secondButton,
    additionalButton,
    showError,
    ...props
}: DialogComponentProps) => {
    const [open, setOpen] = React.useState(false);
    const titleId = React.useId();

    return (
        <React.Fragment>
            <Button onClick={() => setOpen(true)}>Open dialog</Button>
            <Dialog {...props} open={open} onOpenChange={setOpen} aria-labelledby={titleId}>
                <Dialog.Header caption="Header" id={titleId} />
                {showDescription && <Dialog.Body>{description}</Dialog.Body>}
                <Dialog.Footer
                    onClickButtonCancel={() => setOpen(false)}
                    onClickButtonApply={() => setOpen(false)}
                    textButtonApply={mainButton ? 'Apply' : undefined}
                    textButtonCancel={secondButton ? 'Cancel' : undefined}
                    showError={showError}
                    errorText="Error text"
                >
                    {additionalButton && (
                        <Button view="flat" onClick={() => window.alert('Support')}>
                            Support
                        </Button>
                    )}
                </Dialog.Footer>
            </Dialog>
        </React.Fragment>
    );
};
