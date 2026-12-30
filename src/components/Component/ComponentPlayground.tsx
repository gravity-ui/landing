import {ArrowUpRightFromSquare, Sparkles} from '@gravity-ui/icons';
import {Button, Icon, Text, TextInput} from '@gravity-ui/uikit';
import {useTranslation} from 'next-i18next';
import React from 'react';

import {PLAYGROUND_PROMPT_MAX_LENGTH} from '../../constants/playground';
import type {PlaygroundGenerationResult} from '../../constants/playground';
import {block, sendAnalyticsEvent} from '../../utils';
import {openStackblitz} from '../MDXRenderer/Sandbox/stackblitz';

const b = block('component');

export function ComponentPlayground({
    libId,
    componentId,
    title,
}: {
    libId: string;
    componentId: string;
    title: string;
}) {
    const {t} = useTranslation('component');
    const [prompt, setPrompt] = React.useState('');
    const [isGenerating, setIsGenerating] = React.useState(false);
    const [generationResult, setGenerationResult] =
        React.useState<PlaygroundGenerationResult | null>(null);
    const [generationError, setGenerationError] = React.useState<
        'start_creating_playground_error' | 'start_creating_playground_rate_limit' | null
    >(null);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const request = React.useRef<AbortController | null>(null);
    React.useEffect(() => () => request.current?.abort(), []);

    const input = prompt.trim();
    const isTooLong = input.length > PLAYGROUND_PROMPT_MAX_LENGTH;
    const descriptionId = React.useId();

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (request.current) {
            return;
        }
        if (!input || isTooLong) {
            inputRef.current?.focus();
            return;
        }

        const label = `${libId}/${componentId}`;
        setGenerationError(null);
        try {
            let result = generationResult;
            if (result) {
                sendAnalyticsEvent('component_playground_reopen', label);
            } else {
                const controller = new AbortController();
                request.current = controller;
                setIsGenerating(true);
                sendAnalyticsEvent('component_playground_generate', label);
                const response = await fetch('/api/generate-playground', {
                    method: 'POST',
                    signal: controller.signal,
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({input, libId, componentTitle: title}),
                });
                if (response.status === 429) {
                    setGenerationError('start_creating_playground_rate_limit');
                    return;
                }
                if (!response.ok) {
                    throw new Error('Playground generation failed');
                }

                result = (await response.json()) as PlaygroundGenerationResult;
                if (controller.signal.aborted) {
                    return;
                }
                setGenerationResult(result);
                sendAnalyticsEvent('component_playground_generation_completed', label);
            }

            openStackblitz({
                source: result.jsxCode,
                extraStyles: result.cssCode,
                uikit8: true,
                includePlaygroundDependencies: true,
            });
        } catch {
            if (!request.current?.signal.aborted) {
                setGenerationError('start_creating_playground_error');
            }
        } finally {
            request.current = null;
            setIsGenerating(false);
        }
    };

    return (
        <form className={b('playground')} onSubmit={handleSubmit}>
            <div className={b('playground-header')}>
                <div className={b('playground-icon')} aria-hidden="true">
                    <Icon data={Sparkles} size={20} />
                </div>
                <div className={b('playground-copy')}>
                    <Text variant="subheader-2">{t('playground_title')}</Text>
                    <Text id={descriptionId} variant="body-1">
                        {t('playground_description')}
                    </Text>
                </div>
            </div>
            <div className={b('playground-controls')}>
                <TextInput
                    size="xl"
                    controlRef={inputRef}
                    className={b('playground-input')}
                    placeholder={t('playground_placeholder')}
                    validationState={isTooLong ? 'invalid' : undefined}
                    errorPlacement="inside"
                    errorMessage={isTooLong ? t('playground_prompt_too_long') : undefined}
                    value={prompt}
                    disabled={isGenerating}
                    controlProps={{
                        'aria-labelledby': descriptionId,
                    }}
                    onUpdate={(value) => {
                        setGenerationResult(null);
                        setGenerationError(null);
                        setPrompt(value);
                    }}
                />
                <Button type="submit" view="outlined-action" size="xl" loading={isGenerating}>
                    {generationResult
                        ? t('home:start_creating_open_playground')
                        : t('playground_try')}
                    {generationResult && <Icon data={ArrowUpRightFromSquare} size={16} />}
                </Button>
            </div>
            {generationError && (
                <Text className={b('playground-error')} color="danger" role="alert">
                    {t('home:' + generationError)}
                </Text>
            )}
        </form>
    );
}
