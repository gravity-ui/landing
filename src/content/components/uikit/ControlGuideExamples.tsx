import {Check} from '@gravity-ui/icons';
import {Button, Flex, Icon, Label, Popover, Text} from '@gravity-ui/uikit-v8';
import React from 'react';

import '../../../components/MDXRenderer/Sandbox/Sandbox.scss';
import {UIKitDemoFrame} from '../../../components/UIKitDemoFrame/UIKitDemoFrame';
import {useLocale} from '../../../hooks/useLocale';
import {block} from '../../../utils/block';

const sandbox = block('sandbox');

function LabelUseCases({ru}: {ru: boolean}) {
    const rows = [
        [
            ru ? 'Задача 1' : 'Ticket 1',
            <Label key="new" theme="success">
                {ru ? 'Новая' : 'New'}
            </Label>,
        ],
        [
            ru ? 'Задача 2' : 'Ticket 2',
            <Label key="active" theme="unknown">
                {ru ? 'В работе' : 'In progress'}
            </Label>,
        ],
        [
            ru ? 'Задача 3' : 'Ticket 3',
            <Label key="error" theme="danger">
                {ru ? 'Ошибка' : 'Error'}
            </Label>,
        ],
    ];

    return (
        <>
            <style>{`
                .ticket-table {
                    border-collapse: collapse;
                }
                .ticket-table th, .ticket-table td {
                    border: 1px solid var(--g-color-line-generic);
                    padding: 8px 12px;
                    text-align: start;
                }
                .ticket-table th {
                    background: var(--g-color-base-generic);
                }
            `}</style>
            <table className="ticket-table">
                <thead>
                    <tr>
                        <th scope="col">{ru ? 'Название' : 'Name'}</th>
                        <th scope="col">{ru ? 'Статус' : 'Status'}</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map(([name, label]) => (
                        <tr key={String(name)}>
                            <td>{name}</td>
                            <td>{label}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Flex
                direction="column"
                gap="spacing-2"
                alignItems="flex-start"
                style={{padding: 20, background: 'var(--g-color-base-generic)', borderRadius: 12}}
            >
                <Flex gap="spacing-2" alignItems="center" wrap="wrap">
                    <Text variant="subheader-1">{ru ? 'Название продукта' : 'Product name'}</Text>
                    <Label theme="info">{ru ? 'Новинка' : 'New'}</Label>
                </Flex>
                <Label theme="clear">{ru ? 'Бесплатно' : 'Free'}</Label>
            </Flex>
        </>
    );
}

function LabelOverflow({ru}: {ru: boolean}) {
    const items = ru
        ? ['Задача 1', 'Задача 2', 'Задача 3', 'Задача 4']
        : ['Item 1', 'Item 2', 'Item 3', 'Item 4'];
    const hidden = items.slice(2);
    return (
        <Flex gap="spacing-2" alignItems="center" style={{minHeight: 68}}>
            {items.slice(0, 2).join(', ')}
            <Popover
                placement="right"
                openDelay={100}
                content={
                    <div style={{padding: 8}}>
                        {hidden.map((item) => (
                            <div key={item}>{item}</div>
                        ))}
                    </div>
                }
            >
                <button
                    type="button"
                    aria-label={ru ? 'Показать остальные задачи' : 'Show remaining items'}
                    style={{padding: 0, border: 0, background: 'transparent', cursor: 'pointer'}}
                >
                    <Label interactive>+{hidden.length}</Label>
                </button>
            </Popover>
        </Flex>
    );
}

function LabelVariantRow({ru, state}: {ru: boolean; state: 'Default' | 'Icon hover' | 'Hover'}) {
    const text = ru ? 'Лейбл' : 'Label';
    const icon = <Icon data={Check} size={14} />;
    const [closed, setClosed] = React.useState(false);
    const showAll = state !== 'Icon hover';

    return (
        <tr data-state={state}>
            <th scope="row">{state}</th>
            <td>
                {showAll && (
                    <Label theme="warning" size="s">
                        {text}
                    </Label>
                )}
            </td>
            <td>
                {showAll && (
                    <Label theme="warning" size="s" icon={icon}>
                        {text}
                    </Label>
                )}
            </td>
            <td>
                {closed ? (
                    <Button view="flat" onClick={() => setClosed(false)}>
                        {ru ? 'Восстановить' : 'Restore'}
                    </Button>
                ) : (
                    <Label
                        theme="warning"
                        size="s"
                        type="close"
                        closeButtonLabel={ru ? 'Удалить лейбл' : 'Remove label'}
                        onCloseClick={() => setClosed(true)}
                    >
                        {text}
                    </Label>
                )}
            </td>
            <td>
                <Label
                    theme="warning"
                    size="s"
                    icon={icon}
                    type="copy"
                    copyText={text}
                    copyButtonLabel={ru ? 'Скопировать' : 'Copy'}
                >
                    {text}
                </Label>
            </td>
            <td>
                {showAll && (
                    <Label theme="warning" size="s" title={ru ? 'Готово' : 'Done'} icon={icon} />
                )}
            </td>
        </tr>
    );
}

function LabelVariants({ru}: {ru: boolean}) {
    return (
        <div style={{maxWidth: '100%', overflowX: 'auto'}}>
            <style>{`
                .label-variants {
                    border-spacing: 0;
                    white-space: nowrap;
                    text-align: start;
                }
                .label-variants th {
                    text-align: start;
                    font-weight: 500;
                }
                .label-variants td {
                    padding-inline-start: clamp(12px, 4vw, 28px);
                }
                .label-variants tr + tr > * {
                    padding-block-start: 20px;
                }
                [data-state="Hover"] .g-label,
                [data-state="Icon hover"] .g-label__addon_action_close,
                [data-state="Icon hover"] .g-label:has(.g-label__addon_action_copy) {
                    background-color: var(--g-color-base-warning-light-hover);
                }
            `}</style>
            <table className="label-variants">
                <tbody>
                    <LabelVariantRow ru={ru} state="Default" />
                    <LabelVariantRow ru={ru} state="Icon hover" />
                    <LabelVariantRow ru={ru} state="Hover" />
                </tbody>
            </table>
        </div>
    );
}

function LabelFilters({ru}: {ru: boolean}) {
    const filters = ru
        ? [
              ['Автор', 'Алекс'],
              ['Статус', 'В работе'],
              ['Приоритет', 'Высокий'],
          ]
        : [
              ['Author', 'Alex'],
              ['Status', 'In progress'],
              ['Priority', 'High'],
          ];
    const [removed, setRemoved] = React.useState<string[]>([]);

    return (
        <>
            {filters
                .filter(([key]) => !removed.includes(key))
                .map(([key, value]) => (
                    <Label
                        key={key}
                        type="close"
                        size="s"
                        theme="unknown"
                        value={value}
                        closeButtonLabel={ru ? 'Удалить фильтр ' + key : 'Remove filter ' + key}
                        onCloseClick={() => setRemoved((current) => [...current, key])}
                    >
                        {key}
                    </Label>
                ))}
            {removed.length === filters.length && (
                <Button view="flat" onClick={() => setRemoved([])}>
                    {ru ? 'Восстановить фильтры' : 'Restore filters'}
                </Button>
            )}
        </>
    );
}

function LinkStates({ru}: {ru: boolean}) {
    const states = [
        ['Default', 'link', ru ? 'Обычная ссылка' : 'Default link'],
        ['Hover', 'link-hover', ru ? 'При наведении' : 'Hovered link'],
        ['Visited', 'link-visited', ru ? 'Посещённая ссылка' : 'Visited link'],
        ['Hover visited', 'link-visited-hover', ru ? 'При наведении' : 'Hovered visited link'],
    ];

    return states.map(([state, token, example]) => (
        <Flex key={token} direction="column" gap="spacing-2" alignItems="center">
            <Text variant="caption-2">{state}</Text>
            <span style={{color: 'var(--g-color-text-' + token + ')'}}>{example}</span>
        </Flex>
    ));
}

const examples = {
    labelUseCases: LabelUseCases,
    labelOverflow: LabelOverflow,
    labelVariants: LabelVariants,
    labelFilters: LabelFilters,
    linkStates: LinkStates,
};

export function ControlGuideExample({name, title}: {name: keyof typeof examples; title: string}) {
    const Example = examples[name];
    const ru = useLocale() === 'ru';
    return (
        <div className={sandbox()}>
            <UIKitDemoFrame title={title} theme="dark">
                <Example ru={ru} />
            </UIKitDemoFrame>
        </div>
    );
}
