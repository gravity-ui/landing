import {useTranslation} from 'next-i18next';
import React from 'react';

import {block} from '../../../../utils';

import './PlaygroundLoadingText.scss';

const b = block('playground-loading-text');

const STATUS_INTERVAL_MS = 10_000;
export function PlaygroundLoadingText() {
    const {t} = useTranslation('home');
    const statusKeys = React.useMemo(
        () => [
            t('start_creating_generating_playground'),
            t('start_creating_playground_planning'),
            t('start_creating_playground_components'),
            t('start_creating_playground_styles'),
            t('start_creating_playground_code'),
            t('start_creating_playground_preview'),
        ],
        [t],
    );
    const [statusIndex, setStatusIndex] = React.useState(0);

    React.useEffect(() => {
        if (statusIndex === statusKeys.length - 1) {
            return undefined;
        }

        const timerId = window.setTimeout(
            () => setStatusIndex(statusIndex + 1),
            STATUS_INTERVAL_MS,
        );

        return () => window.clearTimeout(timerId);
    }, [statusIndex, statusKeys.length]);

    return (
        <span className={b()} role="status">
            {statusKeys[statusIndex]}
        </span>
    );
}
