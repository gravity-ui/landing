import {Check} from '@gravity-ui/icons';
import {Icon, Label, LabelProps} from '@gravity-ui/uikit-v8';
import {useTranslation} from 'next-i18next';

const iconSizes = {'2xs': 12, xs: 12, s: 14, m: 16};

export function LabelComponent({iconOnly, children, ...props}: LabelProps & {iconOnly: boolean}) {
    const {t} = useTranslation('component');

    if (iconOnly) {
        const name = typeof children === 'string' && children ? children : 'Label';
        const size = iconSizes[props.size ?? 's'];
        return (
            <Label
                {...props}
                type="default"
                title={name}
                icon={
                    <span role="img" aria-label={name}>
                        <Icon data={Check} size={size} />
                    </span>
                }
            />
        );
    }

    return (
        <Label
            closeButtonLabel={t('sandboxCloseLabel')}
            copyButtonLabel={t('sandboxCopyLabel')}
            {...props}
        >
            {children}
        </Label>
    );
}
