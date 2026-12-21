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

test('extracts a single object between inline comments', () => {
    assert.equal(extractAgentJson('Here is the result: ' + json + ' Done.'), json);
});

test('accepts a complete object even when the Markdown fence is unclosed', () => {
    assert.equal(extractAgentJson('```json\n' + json), json);
});

test('leaves malformed, missing or multiple objects invalid for JSON.parse', () => {
    for (const output of ['```json\n{bad}\n```', 'No result', '{"jsxCode":', '}', '{}\n{}']) {
        assert.throws(() => JSON.parse(extractAgentJson(output)), SyntaxError);
    }
});
