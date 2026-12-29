import {
    ArrowRight,
    ArrowUpRightFromSquare,
    ChevronLeft,
    ChevronRight,
    Code,
} from '@gravity-ui/icons';
import {Animatable, AnimateBlock, YFMWrapper} from '@gravity-ui/page-constructor';
import {
    Button,
    ClipboardButton,
    Icon,
    Link,
    Loader,
    Tab,
    TabList,
    TextArea,
} from '@gravity-ui/uikit';
import {useTranslation} from 'next-i18next';
import Prism from 'prismjs';
import 'prismjs/components/prism-bash.js';
import React from 'react';

import chatgptLogo from '../../assets/icons/chatgpt-logo.svg';
import claudeLogo from '../../assets/icons/claude-logo.svg';
import deepseekLogo from '../../assets/icons/deepseek-logo.svg';
import opencodeLogo from '../../assets/icons/opencode-logo.svg';
import sourcecraftLogo from '../../assets/icons/sourcecraft-logo.svg';
import {CustomScrollbar} from '../../components/CustomScrollbar';
import {openStackblitz} from '../../components/MDXRenderer/Sandbox/stackblitz';
import {SCROLL_TO_TEMPLATES_EVENT} from '../../constants';
import {PLAYGROUND_PROMPT_MAX_LENGTH} from '../../constants/playground';
import type {
    PlaygroundExamplePresetId,
    PlaygroundGenerationResult,
} from '../../constants/playground';
import {useIsMobile} from '../../hooks/useIsMobile';
import {block, sendAnalyticsEvent} from '../../utils';
import {CustomBlock} from '../constants';

import './StartCreating.scss';
import {PlaygroundLoadingText} from './components/PlaygroundLoadingText/PlaygroundLoadingText';

const b = block('start-creating');

interface CommandProps {
    command: string;
    onCopy?: () => void;
}

const Command: React.FC<CommandProps> = ({command, onCopy}) => {
    const html = Prism.highlight(command, Prism.languages.bash, 'bash');
    return (
        <div className={b('command')}>
            <CustomScrollbar element="pre" axis="horizontal">
                <code className={b('command-code')} dangerouslySetInnerHTML={{__html: html}} />
            </CustomScrollbar>
            <ClipboardButton
                text={command}
                className={b('command-copy')}
                size="m"
                onCopy={onCopy}
            />
        </div>
    );
};

export type StartCreatingProps = Animatable & {
    title: string;
    ai: {
        title: string;
        install: {
            title: string;
            description: string;
            command: string;
        };
        build: {
            title: string;
            examples: {id: PlaygroundExamplePresetId; text: string}[];
        };
    };
    manual: {
        title: string;
        description: string;
        command: string;
        link: {
            title: string;
            href: string;
        };
    };
};

export type StartCreatingModel = StartCreatingProps & {
    type: CustomBlock.StartCreating;
};

const AI_TAB = 'ai';
const MANUAL_TAB = 'manual';
const INITIAL_EXAMPLE_INDEX = 0;
const PLAYGROUND_POWERED_BY = 'Powered by';

const AI_LOGOS = [
    {name: 'SourceCraft', icon: sourcecraftLogo},
    {name: 'OpenCode', icon: opencodeLogo},
    {name: 'DeepSeek', icon: deepseekLogo},
    {name: 'ChatGPT', icon: chatgptLogo},
    {name: 'Claude', icon: claudeLogo},
];

const AiLogos: React.FC = () => (
    <span className={b('ai-logos')}>
        {AI_LOGOS.map(({name, icon}) => (
            <span key={name} className={b('ai-logo')} title={name}>
                <Icon data={icon} size={16} />
            </span>
        ))}
    </span>
);

export const StartCreatingBlock: React.FC<StartCreatingProps> = ({animated, title, ai, manual}) => {
    const {t} = useTranslation('home');
    const isMobile = useIsMobile();
    const blockRef = React.useRef<HTMLDivElement>(null);
    const cardRef = React.useRef<HTMLElement>(null);
    const promptControlRef = React.useRef<HTMLTextAreaElement>(null);
    const focusPromptAfterEditRef = React.useRef(false);
    const promptSelectionRef = React.useRef<{
        start: number;
        end: number;
        direction: HTMLTextAreaElement['selectionDirection'];
    } | null>(null);
    const [activeTab, setActiveTab] = React.useState<string>(AI_TAB);
    const [exampleIndex, setExampleIndex] = React.useState(INITIAL_EXAMPLE_INDEX);
    const [promptText, setPromptText] = React.useState(
        ai.build.examples[INITIAL_EXAMPLE_INDEX]?.text ?? '',
    );
    const [isGenerating, setIsGenerating] = React.useState(false);
    const [generationResult, setGenerationResult] =
        React.useState<PlaygroundGenerationResult | null>(null);
    const [generationError, setGenerationError] = React.useState<
        'start_creating_playground_error' | 'start_creating_playground_rate_limit' | null
    >(null);

    // The textarea is still hidden when "Edit prompt" is clicked, so it cannot receive focus yet.
    React.useEffect(() => {
        if (!generationResult && focusPromptAfterEditRef.current) {
            focusPromptAfterEditRef.current = false;
            const textarea = promptControlRef.current;
            if (textarea) {
                textarea.focus();
                // Restore the caret or selection from before generation hid the textarea.
                const selection = promptSelectionRef.current;
                if (selection) {
                    textarea.setSelectionRange(selection.start, selection.end, selection.direction);
                }
            }
        }
    }, [generationResult]);

    React.useEffect(() => {
        const scrollTo = () => {
            blockRef.current?.scrollIntoView({behavior: 'smooth'});
        };

        window.addEventListener(SCROLL_TO_TEMPLATES_EVENT, scrollTo);

        return () => {
            window.removeEventListener(SCROLL_TO_TEMPLATES_EVENT, scrollTo);
        };
    }, []);

    React.useEffect(() => {
        const card = cardRef.current;

        if (!card || typeof IntersectionObserver === 'undefined') {
            return undefined;
        }

        const VIEW_THRESHOLD = 0.2;

        const observer = new IntersectionObserver(
            (entries) => {
                if (
                    entries.some(
                        (entry) =>
                            entry.isIntersecting && entry.intersectionRatio >= VIEW_THRESHOLD,
                    )
                ) {
                    sendAnalyticsEvent('start_creating_view');
                    observer.disconnect();
                }
            },
            {threshold: VIEW_THRESHOLD},
        );

        observer.observe(card);

        return () => observer.disconnect();
    }, []);

    const onTabUpdate = (tab: string) => {
        setActiveTab(tab);
        sendAnalyticsEvent('tab_switch', tab);
    };

    const updatePrompt = React.useCallback((value: string) => {
        setPromptText(value);
        setGenerationResult(null);
        setGenerationError(null);
    }, []);

    const {examples} = ai.build;
    const examplesCount = examples.length;
    const changeExample = React.useCallback(
        (offset: number) => {
            const nextIndex = (exampleIndex + offset + examplesCount) % examplesCount;

            setExampleIndex(nextIndex);
            updatePrompt(examples[nextIndex]?.text ?? '');
        },
        [exampleIndex, examples, examplesCount, updatePrompt],
    );

    const handlePlaygroundClick = async () => {
        if (isGenerating) {
            return;
        }

        setGenerationError(null);

        const textarea = promptControlRef.current;
        // Save the caret or selection so "Edit prompt" can restore it after generation.
        promptSelectionRef.current = textarea
            ? {
                  start: textarea.selectionStart,
                  end: textarea.selectionEnd,
                  direction: textarea.selectionDirection,
              }
            : null;

        try {
            setIsGenerating(true);
            const input = promptText.trim();
            const examplePresetId = examples.find(({text}) => text.trim() === input)?.id;
            let response: Response;
            if (examplePresetId) {
                sendAnalyticsEvent('playground_generate_example_prompt');
                response = await fetch('/api/playground-preset', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({examplePresetId}),
                });
            } else {
                sendAnalyticsEvent('playground_generate_custom_prompt');
                response = await fetch('/api/generate-playground', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({input}),
                });
            }

            if (response.status === 429) {
                setGenerationError('start_creating_playground_rate_limit');
                return;
            }

            if (!response.ok) {
                throw new Error('Playground generation failed');
            }

            const result = (await response.json()) as PlaygroundGenerationResult;
            setGenerationResult(result);
            sendAnalyticsEvent('playground_generation_completed');
            openStackblitz({
                source: result.jsxCode,
                extraStyles: result.cssCode,
                uikit8: true,
                includePlaygroundDependencies: true,
            });
        } catch {
            setGenerationError('start_creating_playground_error');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleOpenPlayground = () => {
        if (!generationResult) {
            return;
        }

        sendAnalyticsEvent('playground_reopen');
        setGenerationError(null);
        try {
            openStackblitz({
                source: generationResult.jsxCode,
                extraStyles: generationResult.cssCode,
                uikit8: true,
                includePlaygroundDependencies: true,
            });
        } catch {
            setGenerationError('start_creating_playground_error');
        }
    };

    const playgroundActionLabel = t('start_creating_try_playground');

    return (
        <React.Fragment>
            <div id="quick-start" ref={blockRef} />
            <AnimateBlock className={b()} animate={animated}>
                <h2 className={b('title')} data-section="templates">
                    <YFMWrapper
                        content={title}
                        modifiers={{constructor: true}}
                        contentClassName={b('title-content')}
                    />
                </h2>
                <section className={b('card')} ref={cardRef}>
                    <div className={b('tabs-wrapper')}>
                        <TabList
                            size="xl"
                            className={b('tabs')}
                            value={activeTab}
                            onUpdate={onTabUpdate}
                        >
                            <Tab value={AI_TAB} icon={<AiLogos />}>
                                {ai.title}
                            </Tab>
                            <Tab value={MANUAL_TAB} icon={<Icon data={Code} size={20} />}>
                                {manual.title}
                            </Tab>
                        </TabList>
                    </div>
                    {activeTab === AI_TAB ? (
                        <div className={b('steps')}>
                            <div className={b('step')}>
                                <div className={b('step-header')}>
                                    <h3 className={b('step-title')}>{ai.install.title}</h3>
                                </div>
                                <p className={b('step-description')}>{ai.install.description}</p>
                                <Command
                                    command={ai.install.command}
                                    onCopy={() => sendAnalyticsEvent('install_copy', 'ai')}
                                />
                            </div>
                            <div className={b('step')}>
                                <div className={b('step-header')}>
                                    <h3 className={b('step-title')}>{ai.build.title}</h3>
                                    <div className={b('example-navigation')} dir="ltr">
                                        <Button
                                            view="flat-secondary"
                                            size="s"
                                            disabled={isGenerating}
                                            onClick={() => changeExample(-1)}
                                            aria-label={t('start_creating_example_prev')}
                                        >
                                            <Icon data={ChevronLeft} size={16} />
                                        </Button>
                                        <span className={b('example-counter')}>
                                            {exampleIndex + 1}/{examplesCount}
                                        </span>
                                        <Button
                                            view="flat-secondary"
                                            size="s"
                                            disabled={isGenerating}
                                            onClick={() => changeExample(1)}
                                            aria-label={t('start_creating_example_next')}
                                        >
                                            <Icon data={ChevronRight} size={16} />
                                        </Button>
                                    </div>
                                </div>
                                <div className={b('example')}>
                                    <div
                                        className={b('example-content', {
                                            hidden: isGenerating || Boolean(generationResult),
                                        })}
                                    >
                                        <TextArea
                                            controlRef={promptControlRef}
                                            controlProps={{
                                                'aria-label': ai.build.title,
                                                maxLength: PLAYGROUND_PROMPT_MAX_LENGTH,
                                            }}
                                            view="clear"
                                            size="xl"
                                            minRows={3}
                                            disabled={isGenerating}
                                            value={promptText}
                                            onUpdate={updatePrompt}
                                        />
                                        <footer className={b('example-footer')}>
                                            <span className={b('example-credit')}>
                                                {PLAYGROUND_POWERED_BY}
                                                <span
                                                    className={b('example-credit-logo')}
                                                    role="img"
                                                    aria-label="Gravity UI"
                                                />
                                            </span>
                                            <Button
                                                className={b('example-action')}
                                                view="action"
                                                size="xl"
                                                disabled={!promptText.trim()}
                                                onClick={handlePlaygroundClick}
                                                aria-label={playgroundActionLabel}
                                            >
                                                {!isMobile && playgroundActionLabel}
                                                <Icon data={ArrowRight} size={16} />
                                            </Button>
                                        </footer>
                                    </div>
                                    {isGenerating && (
                                        <div className={b('example-overlay')}>
                                            <Loader size="l" />
                                            <PlaygroundLoadingText />
                                        </div>
                                    )}
                                    {generationResult && (
                                        <div className={b('example-overlay')}>
                                            <Button
                                                view="flat-action"
                                                size="xl"
                                                onClick={handleOpenPlayground}
                                            >
                                                {t('start_creating_open_playground')}
                                                <Icon data={ArrowUpRightFromSquare} size={16} />
                                            </Button>
                                            <Button
                                                view="flat-secondary"
                                                onClick={() => {
                                                    sendAnalyticsEvent('playground_edit_prompt');
                                                    focusPromptAfterEditRef.current = true;
                                                    updatePrompt(promptText);
                                                }}
                                            >
                                                {t('start_creating_edit_prompt')}
                                            </Button>
                                        </div>
                                    )}
                                    {generationError && (
                                        <p className={b('example-error')} role="alert">
                                            {t(generationError)}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className={b('manual')}>
                            <p className={b('step-description')}>{manual.description}</p>
                            <Command
                                command={manual.command}
                                onCopy={() => sendAnalyticsEvent('install_copy', 'manual')}
                            />
                            <Link
                                className={b('manual-link')}
                                href={manual.link.href}
                                target="_blank"
                                rel="noopener"
                            >
                                {manual.link.title}
                                <Icon data={ArrowUpRightFromSquare} size={16} />
                            </Link>
                        </div>
                    )}
                </section>
            </AnimateBlock>
        </React.Fragment>
    );
};

export default StartCreatingBlock;
