import {User, type UserProps} from '@gravity-ui/uikit-v8';
import React from 'react';

const USER_AVATAR: UserProps['avatar'] = {text: 'Charles Darwin', theme: 'brand'};

export const UserSandbox: React.FC<UserProps & {showDescription: boolean}> = ({
    showDescription,
    description,
    ...props
}) => {
    return (
        <User
            {...props}
            avatar={USER_AVATAR}
            description={showDescription ? description : undefined}
        />
    );
};
