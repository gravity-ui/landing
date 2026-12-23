import {Button, UserLabel, type UserLabelProps} from '@gravity-ui/uikit-v8';
import {useRouter} from 'next/router';
import React from 'react';

type Props = UserLabelProps & {
    state: 'default' | 'hover';
    closable: boolean;
};

const hoverStyle = {
    backgroundColor: 'var(--g-color-base-simple-hover)',
    '--g-color-line-generic-solid': 'transparent',
};

export function UserLabelSandbox({state, closable, avatar, type, ...props}: Props) {
    const ru = useRouter().query.lang === 'ru';
    const [closed, setClosed] = React.useState(false);

    if (closed) {
        return (
            <Button onClick={() => setClosed(false)}>
                {ru ? 'Показать UserLabel' : 'Show UserLabel'}
            </Button>
        );
    }

    return (
        <UserLabel
            {...props}
            type={type}
            avatar={type === 'person' && avatar ? avatar : undefined}
            style={state === 'hover' ? hoverStyle : undefined}
            onCloseClick={closable ? () => setClosed(true) : undefined}
        />
    );
}
