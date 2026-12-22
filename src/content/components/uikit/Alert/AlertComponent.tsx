import {Alert, AlertProps, Button} from '@gravity-ui/uikit-v8';
import React from 'react';

export function AlertComponent({
    showTitle,
    title,
    closable,
    ...props
}: AlertProps & {showTitle: boolean; closable: boolean}) {
    const [closed, setClosed] = React.useState(false);
    if (closed) return <Button onClick={() => setClosed(false)}>Show alert</Button>;
    return (
        <Alert
            {...props}
            title={showTitle ? title : undefined}
            actions={[{text: 'OK', handler: () => setClosed(true)}]}
            onClose={closable ? () => setClosed(true) : undefined}
        />
    );
}
