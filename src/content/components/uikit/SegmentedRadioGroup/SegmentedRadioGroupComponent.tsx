import {PaperPlane, TrashBin, Tray} from '@gravity-ui/icons';
import {
    Flex,
    Icon,
    SegmentedRadioGroup,
    SegmentedRadioGroupProps,
    Text,
} from '@gravity-ui/uikit-v8';
import {useRouter} from 'next/router';

type SegmentedRadioGroupComponentProps = Pick<
    SegmentedRadioGroupProps,
    'size' | 'width' | 'disabled'
> & {
    showText: boolean;
    showIcon: boolean;
    showCounter: boolean;
};

export const SegmentedRadioGroupComponent = ({
    showText,
    showIcon,
    showCounter,
    ...props
}: SegmentedRadioGroupComponentProps) => {
    const ru = useRouter().query.lang === 'ru';
    const folders = [
        {id: 'inbox', name: ru ? 'Входящие' : 'Inbox', icon: Tray, count: 35},
        {id: 'sent', name: ru ? 'Исходящие' : 'Sent', icon: PaperPlane, count: 17},
        {id: 'trash', name: ru ? 'Корзина' : 'Trash', icon: TrashBin, count: 2},
    ];
    return (
        <div
            style={{
                display: 'flex',
                overflowX: 'auto',
                padding: 2,
                width: props.width === 'max' ? '100%' : undefined,
            }}
        >
            <SegmentedRadioGroup
                {...props}
                style={{minWidth: 'max-content'}}
                defaultValue="inbox"
                aria-label={ru ? 'Папки' : 'Folders'}
            >
                {folders.map(({id, name, icon, count}) => (
                    <SegmentedRadioGroup.Option
                        key={id}
                        value={id}
                        title={showText ? undefined : name}
                        controlProps={{'aria-label': showCounter ? `${name} (${count})` : name}}
                    >
                        <Flex
                            as="span"
                            height="1lh"
                            alignItems="center"
                            justifyContent="center"
                            gap="spacing-1"
                        >
                            {(showIcon || !showText) && <Icon data={icon} size={16} />}
                            {showText && name}
                            {showCounter && <Text color="secondary">{count}</Text>}
                        </Flex>
                    </SegmentedRadioGroup.Option>
                ))}
            </SegmentedRadioGroup>
        </div>
    );
};
