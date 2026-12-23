import {Gear} from '@gravity-ui/icons';
import {Button, ButtonProps, Icon} from '@gravity-ui/uikit-v8';
import {useTranslation} from 'next-i18next';
import {FC} from 'react';

export const ButtonWrapper: FC<
    ButtonProps & {
        startIcon?: boolean;
        endIcon?: boolean;
        onlyIcon?: boolean;
    }
> = ({onlyIcon, startIcon, endIcon, children, ...props}) => {
    const {t} = useTranslation('component');

    return (
        <Button aria-label={onlyIcon ? t('sandboxSettings') : undefined} {...props}>
            {(onlyIcon || startIcon) && <Icon data={Gear} />}
            {!onlyIcon && children}
            {!onlyIcon && endIcon && <Icon data={Gear} />}
        </Button>
    );
};
