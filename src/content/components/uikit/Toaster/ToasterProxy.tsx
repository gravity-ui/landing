import {
    MobileProvider,
    ToastProps,
    ToasterComponent,
    ToasterProvider,
    useToaster,
} from '@gravity-ui/uikit-v8';
import {toaster} from '@gravity-ui/uikit-v8/toaster-singleton';
import React, {FC} from 'react';

export interface SandboxProps {
    isMobile: boolean;
    action: string;
    showTitle: boolean;
    showDescription: boolean;
    showAction: boolean;
}

type Props = ToastProps & SandboxProps;

const ToasterComponentAPI: FC<ToastProps> = (props) => {
    const toasterInstance = useToaster();

    React.useEffect(() => {
        if (toasterInstance.has(props.name)) {
            toasterInstance.update(props.name, props);
        } else {
            toasterInstance.add(props);
        }
    }, [props]);

    return null;
};

export const ToasterProxy: FC<Props> = ({
    name = 'demo-toast',
    isMobile,
    showTitle,
    title,
    showDescription,
    content,
    showAction,
    action,
    autoHiding,
    ...props
}) => {
    return (
        <MobileProvider mobile={isMobile} key={String(isMobile)}>
            <ToasterProvider toaster={toaster}>
                <ToasterComponentAPI
                    {...props}
                    name={name}
                    title={showTitle ? title : undefined}
                    content={showDescription ? content : undefined}
                    autoHiding={autoHiding === false ? autoHiding : 5000}
                    actions={
                        showAction && action
                            ? [{label: action, removeAfterClick: false, onClick() {}}]
                            : undefined
                    }
                />
                <ToasterComponent />
            </ToasterProvider>
        </MobileProvider>
    );
};

ToasterProxy.displayName = 'ToasterProxy';
