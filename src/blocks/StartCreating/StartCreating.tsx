import {
    ArrowRight,
    ArrowUpRightFromSquare,
    ChevronLeft,
    ChevronRight,
    Code,
} from '@gravity-ui/icons';
import {Animatable, AnimateBlock, YFMWrapper} from '@gravity-ui/page-constructor';
import {Button, ClipboardButton, Icon, Link, Tab, TabList, TextArea} from '@gravity-ui/uikit';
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
import {SCROLL_TO_TEMPLATES_EVENT} from '../../constants';
import {useIsMobile} from '../../hooks/useIsMobile';
import {block, sendAnalyticsEvent} from '../../utils';
import {CustomBlock} from '../constants';

import './StartCreating.scss';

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
            examples: string[];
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
    const [activeTab, setActiveTab] = React.useState<string>(AI_TAB);
    const [exampleIndex, setExampleIndex] = React.useState(0);
    const [promptEdits, setPromptEdits] = React.useState<Record<string, string>>({});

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

    const examplesCount = ai.build.examples.length;
    const example = ai.build.examples[exampleIndex];
    const prompt = promptEdits[example] ?? example;
    const showPrevExample = () =>
        setExampleIndex((index) => (index - 1 + examplesCount) % examplesCount);
    const showNextExample = () => setExampleIndex((index) => (index + 1) % examplesCount);

    return (
        <React.Fragment>
            <div ref={blockRef} />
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
                                            onClick={showPrevExample}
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
                                            onClick={showNextExample}
                                            aria-label={t('start_creating_example_next')}
                                        >
                                            <Icon data={ChevronRight} size={16} />
                                        </Button>
                                    </div>
                                </div>
                                <div className={b('example')}>
                                    <TextArea
                                        controlProps={{
                                            'aria-label': ai.build.title,
                                        }}
                                        view="clear"
                                        size="xl"
                                        minRows={3}
                                        value={prompt}
                                        onUpdate={(value) =>
                                            setPromptEdits((edits) => ({
                                                ...edits,
                                                [example]: value,
                                            }))
                                        }
                                    />
                                    <footer className={b('example-footer')}>
                                        <span className={b('example-credit')}>
                                            {t('start_creating_powered_by')}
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
                                            aria-disabled="true"
                                            aria-label={t('start_creating_try_playground')}
                                        >
                                            {!isMobile && t('start_creating_try_playground')}
                                            <Icon data={ArrowRight} size={16} />
                                        </Button>
                                    </footer>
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
