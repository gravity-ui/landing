import {Flex, Skeleton} from '@gravity-ui/uikit-v8';

import type {LoadingType} from '../loadingTypes';

export function SkeletonComponent({type}: {type: LoadingType}) {
    return (
        <Flex direction="column" gap="spacing-4" style={{width: 280, maxWidth: '100%'}}>
            {(type === 'User' || type === 'User + block') && (
                <Flex alignItems="center" gap="spacing-3">
                    <Skeleton variant="circle" size="xl" />
                    <Flex direction="column" gap="spacing-2" style={{flex: 1}}>
                        <Skeleton height={14} width="70%" />
                        <Skeleton height={10} width="45%" />
                    </Flex>
                </Flex>
            )}
            {(type === 'Block' || type === 'User + block') && <Skeleton height={80} />}
            {type === 'Multilines' && (
                <>
                    <Skeleton variant="text" />
                    <Skeleton variant="text" />
                    <Skeleton variant="text" width="65%" />
                </>
            )}
        </Flex>
    );
}
