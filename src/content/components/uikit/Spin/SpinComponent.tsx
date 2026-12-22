import {Flex, Spin, type SpinProps, Text, User} from '@gravity-ui/uikit-v8';
import {useRouter} from 'next/router';

import type {LoadingType} from '../loadingTypes';

export function SpinComponent({type, size}: {type: LoadingType; size: SpinProps['size']}) {
    const ru = useRouter().query.lang === 'ru';
    const items = ru
        ? ['Профиль', 'Документы', 'Активность']
        : ['Profile', 'Documents', 'Activity'];

    return (
        <Flex direction="column" gap="spacing-3" style={{width: 280, maxWidth: '100%'}}>
            {(type === 'User' || type === 'User + block') && (
                <Flex alignItems="center" justifyContent="space-between" gap="spacing-3">
                    <User avatar={{text: 'Ada Lovelace'}} name="Ada Lovelace" />
                    {type === 'User' && <Spin size={size} />}
                </Flex>
            )}
            {(type === 'Block' || type === 'User + block') && (
                <Flex
                    alignItems="center"
                    justifyContent="center"
                    style={{
                        height: 96,
                        background: 'var(--g-color-base-generic)',
                        borderRadius: 12,
                    }}
                >
                    <Spin size={size} />
                </Flex>
            )}
            {type === 'Multilines' &&
                items.map((name) => (
                    <Flex key={name} alignItems="center" gap="spacing-3">
                        <Spin size={size} />
                        <Text>{name}</Text>
                    </Flex>
                ))}
        </Flex>
    );
}
