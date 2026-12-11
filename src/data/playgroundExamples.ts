import type {PlaygroundExamplePresetId, PlaygroundGenerationResult} from '../constants/playground';

const layoutStyles = `
.container {
    box-sizing: border-box;
    display: block;
    padding: clamp(var(--g-spacing-4), 4vw, var(--g-spacing-10));
}

.container > .demo {
    width: 100%;
    max-width: 1120px;
    margin: 0 auto;
    display: grid;
    gap: var(--g-spacing-8);
}

.demo-heading, .demo-panel {
    display: grid;
    gap: var(--g-spacing-3);
}

.demo-panel {
    min-width: 0;
    padding: var(--g-spacing-5);
}

.demo-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
    gap: var(--g-spacing-4);
}

.demo-toolbar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: var(--g-spacing-3);
}
`;

const examplePresets: Record<PlaygroundExamplePresetId, PlaygroundGenerationResult> = {
    dashboard: {
        jsxCode: `
import {useState} from 'react';
import {Chart, type ChartData} from '@gravity-ui/charts';
import {Card, SegmentedRadioGroup, Text} from '@gravity-ui/uikit';

const dailyRequests = [820, 980, 910, 1240, 1180, 1470, 1360, 1520, 1430, 1710, 1620, 1800, 1650, 1920];
const number = new Intl.NumberFormat('en-US');

export default function App() {
    const [period, setPeriod] = useState('7');
    const requests = dailyRequests.slice(-Number(period));
    const total = requests.reduce((sum, count) => sum + count, 0);
    const chart: ChartData = {
        xAxis: {type: 'datetime'},
        yAxis: [{title: {text: 'Requests'}}],
        series: {
            data: [{
                type: 'line',
                name: 'API requests',
                data: requests.map((y, index) => ({
                    x: Date.UTC(2026, 10, 15 - requests.length + index),
                    y,
                })),
            }],
        },
    };

    return (
        <main className="demo">
            <header className="demo-toolbar">
                <div className="demo-heading">
                    <Text as="h1" variant="header-2">Usage overview</Text>
                    <Text color="secondary">Daily API traffic for the demo workspace</Text>
                </div>
                <SegmentedRadioGroup
                    aria-label="Reporting period"
                    value={period}
                    onUpdate={setPeriod}
                    options={[{value: '7', content: '7 days'}, {value: '14', content: '14 days'}]}
                />
            </header>
            <section className="demo-grid" aria-label="Usage metrics">
                {[
                    ['Total requests', total],
                    ['Daily average', Math.round(total / requests.length)],
                    ['Peak day', Math.max(...requests)],
                ].map(([label, value]) => (
                    <Card key={label} className="demo-panel" view="outlined">
                        <Text color="secondary">{label}</Text>
                        <Text variant="header-2">{number.format(Number(value))}</Text>
                    </Card>
                ))}
            </section>
            <Card className="demo-panel" view="outlined">
                <Text as="h2" variant="subheader-2">Requests over time</Text>
                <div className="usage-chart"><Chart data={chart} /></div>
            </Card>
        </main>
    );
}
`,
        cssCode:
            layoutStyles +
            `
.usage-chart {
    height: clamp(240px, 42vw, 360px);
    min-width: 0;
}
`,
    },
    landing: {
        jsxCode: `
import {useState} from 'react';
import {Button, Card, Dialog, Text} from '@gravity-ui/uikit';

const features = [
    {title: 'Plan the work', description: 'Break projects into milestones and give every task a clear owner.'},
    {title: 'Keep decisions visible', description: 'Capture updates alongside the work so anyone can get up to speed.'},
    {title: 'See what is blocked', description: 'Spot overdue tasks and dependencies before they delay a release.'},
];

const plans = [
    {name: 'Starter', price: '$0', detail: '3 projects and up to 5 teammates'},
    {name: 'Team', price: '$12', detail: 'Unlimited projects, shared templates and reporting'},
];

export default function App() {
    const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

    return (
        <main className="demo">
            <Card className="demo-panel product-hero" view="filled">
                <Text variant="subheader-2" color="secondary">Dayline</Text>
                <Text as="h1" variant="display-2">Make room for focused work</Text>
                <Text variant="body-2" color="secondary">
                    Plan projects, share decisions and follow progress in one workspace.
                </Text>
                <Button view="action" size="l" href="#pricing">Explore plans</Button>
            </Card>
            <section className="demo-heading">
                <Text as="h2" variant="header-1">Built for project teams</Text>
                <div className="demo-grid">
                    {features.map(({title, description}) => (
                        <Card key={title} className="demo-panel" view="outlined">
                            <Text as="h3" variant="subheader-2">{title}</Text>
                            <Text color="secondary">{description}</Text>
                        </Card>
                    ))}
                </div>
            </section>
            <section id="pricing" className="demo-heading">
                <Text as="h2" variant="header-1">Pricing</Text>
                <div className="demo-grid">
                    {plans.map(({name, price, detail}) => (
                        <Card key={name} className="demo-panel product-plan" view="outlined">
                            <Text as="h3" variant="subheader-2">{name}</Text>
                            <Text variant="header-2">{price} <Text color="secondary">/ seat / month</Text></Text>
                            <Text color="secondary">{detail}</Text>
                            <Button view={name === 'Team' ? 'action' : 'outlined'} onClick={() => setSelectedPlan(name)}>
                                View {name} plan
                            </Button>
                        </Card>
                    ))}
                </div>
            </section>
            <Dialog
                open={selectedPlan !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelectedPlan(null);
                    }
                }}
                maxWidth="s"
                fullWidth
            >
                <Dialog.Header caption={selectedPlan ?? ''} />
                <Dialog.Body>
                    <Text>{plans.find(({name}) => name === selectedPlan)?.detail}</Text>
                </Dialog.Body>
            </Dialog>
        </main>
    );
}
`,
        cssCode:
            layoutStyles +
            `
.product-hero {
    justify-items: start;
    align-content: center;
    padding: clamp(var(--g-spacing-5), 6vw, var(--g-spacing-10));
    background: var(--g-color-base-selection);
}

.product-hero > h1 {
    max-width: 18ch;
}

.product-plan {
    justify-items: start;
}

#pricing {
    scroll-margin-top: var(--g-spacing-4);
}
`,
    },
    admin: {
        jsxCode: `
import {useState} from 'react';
import {Card, Label, Text, TextInput} from '@gravity-ui/uikit';
import {Table, type TableColumnConfig} from '@gravity-ui/uikit/legacy';

const orders = [
    {id: '#1042', customer: 'Mia Chen', date: 'Nov 14', total: '$128.00', status: 'Paid'},
    {id: '#1041', customer: 'Oliver Reed', date: 'Nov 14', total: '$72.50', status: 'Pending'},
    {id: '#1040', customer: 'Amara Singh', date: 'Nov 13', total: '$244.00', status: 'Shipped'},
    {id: '#1039', customer: 'Noah Silva', date: 'Nov 13', total: '$56.00', status: 'Paid'},
    {id: '#1038', customer: 'Sofia Martin', date: 'Nov 12', total: '$91.00', status: 'Shipped'},
];

const columns: TableColumnConfig<(typeof orders)[number]>[] = [
    {id: 'id', name: 'Order'},
    {id: 'customer', name: 'Customer'},
    {id: 'date', name: 'Date'},
    {id: 'total', name: 'Total'},
    {
        id: 'status',
        name: 'Status',
        template: ({status}) => (
            <Label theme={status === 'Paid' ? 'success' : status === 'Pending' ? 'warning' : 'info'}>
                {status}
            </Label>
        ),
    },
];

export default function App() {
    const [query, setQuery] = useState('');
    const search = query.trim().toLowerCase();
    const filteredOrders = orders.filter(({id, customer}) =>
        id.includes(search) || customer.toLowerCase().includes(search),
    );

    return (
        <main className="demo">
            <header className="demo-heading">
                <Text as="h1" variant="header-2">Welcome back, Alex</Text>
                <Text color="secondary">Here is your store activity for the last seven days.</Text>
            </header>
            <section className="demo-grid" aria-label="Store metrics">
                {[
                    ['Revenue', '$8,460'],
                    ['Orders', '124'],
                    ['Awaiting fulfillment', '12'],
                ].map(([label, value]) => (
                    <Card key={label} className="demo-panel" view="outlined">
                        <Text color="secondary">{label}</Text>
                        <Text variant="header-2">{value}</Text>
                    </Card>
                ))}
            </section>
            <Card className="demo-panel" view="outlined">
                <div className="demo-toolbar">
                    <Text as="h2" variant="subheader-2">Recent orders</Text>
                    <div className="order-search">
                        <TextInput
                            aria-label="Search recent orders"
                            placeholder="Order ID or customer"
                            value={query}
                            onUpdate={setQuery}
                            hasClear
                        />
                    </div>
                </div>
                <div className="order-table" tabIndex={0} role="region" aria-label="Recent orders">
                    <Table
                        data={filteredOrders}
                        columns={columns}
                        getRowId="id"
                        emptyMessage="No matching orders"
                        width="max"
                    />
                </div>
            </Card>
        </main>
    );
}
`,
        cssCode:
            layoutStyles +
            `
.order-search {
    width: min(100%, 250px);
}

.order-table {
    max-width: 100%;
    overflow-x: auto;
}
`,
    },
};

export function getPlaygroundExamplePreset(
    presetId: unknown,
): PlaygroundGenerationResult | undefined {
    if (typeof presetId === 'string' && Object.hasOwn(examplePresets, presetId)) {
        const preset = examplePresets[presetId as PlaygroundExamplePresetId];
        return preset.jsxCode.trim() ? preset : undefined;
    }
    return undefined;
}
