import assert from 'node:assert/strict';
import test from 'node:test';

import {extractAgentJson} from './extractAgentJson.ts';

const result = {
    jsxCode: 'export default function App() {\n    return <div title="Hello">OK</div>;\n}',
    cssCode: '.modal { padding: 24px; }',
};
const json = JSON.stringify(result, null, 4);

test('preserves raw JSON and escaped code', () => {
    assert.equal(extractAgentJson('  ' + json + '\n'), json);
});

test('extracts unfenced JSON after the agent announces a documentation search', () => {
    const output =
        "I'll search the documentation for the relevant components.\n\n" + JSON.stringify(result);

    assert.deepEqual(JSON.parse(extractAgentJson(output)), result);
});

test('extracts JSON surrounded by agent commentary', () => {
    const output = [
        "I'll look up the docs for the components I need.",
        '',
        '```json',
        json,
        '```',
        'Done.',
    ];
    assert.deepEqual(JSON.parse(extractAgentJson(output.join('\n'))), result);
});

test('supports unlabelled fences', () => {
    assert.equal(extractAgentJson(['```', json, '```'].join('\n')), json);
});

test('supports uppercase labels, indentation, CRLF and longer closing fences', () => {
    const output = ['  ```JSON ', '{}', '  ````'].join('\r\n');
    assert.equal(extractAgentJson(output), '{}');
});

test('prefers the last JSON block over examples and unrelated blocks', () => {
    const output = [
        '```json',
        '{}',
        '```',
        '```tsx',
        '<App />',
        '```',
        '```json',
        json,
        '```',
        '```',
        '{}',
        '```',
    ];
    assert.equal(extractAgentJson(output.join('\n')), json);
});

test('does not silently accept malformed JSON, unclosed fences or unrelated code', () => {
    for (const output of ['```json\n{bad}\n```', '```json\n{}', '```js\n{}\n```', 'No result']) {
        assert.throws(() => JSON.parse(extractAgentJson(output)), SyntaxError);
    }
});
