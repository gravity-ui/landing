import assert from 'node:assert/strict';
import test from 'node:test';

import {extractAgentJson} from './extractAgentJson.ts';

const cases = [
    {
        input: '  {"jsxCode":"<div title=\\"OK\\" />","cssCode":".demo { padding: 4px; }"}\n',
        expected: '{"jsxCode":"<div title=\\"OK\\" />","cssCode":".demo { padding: 4px; }"}',
    },
    {
        input: `I'll look up the relevant component docs first.

{"jsxCode":"import * as React from 'react';\\nexport default function App() { return <div />; }","cssCode":".demo {\\n    max-width: 480px;\\n}\\n"}`,
        expected: `{"jsxCode":"import * as React from 'react';\\nexport default function App() { return <div />; }","cssCode":".demo {\\n    max-width: 480px;\\n}\\n"}`,
    },
    {
        input: `I'll search the documentation for the relevant components.

{"jsxCode":"export default function App() { return <Button />; }","cssCode":""}`,
        expected: '{"jsxCode":"export default function App() { return <Button />; }","cssCode":""}',
    },
    {
        input: 'Here is the result:\n```json\n{"jsxCode":"<Button />"}\n```\nDone.',
        expected: '{"jsxCode":"<Button />"}',
    },
    {
        input: '```\n{"jsxCode":"<Button />"}\n```',
        expected: '{"jsxCode":"<Button />"}',
    },
    {
        input: '  ```JSON \r\n  {}\r\n  ````',
        expected: '{}',
    },
    {
        input: 'Here is the result: {"jsxCode":"<Button />"} Done.',
        expected: '{"jsxCode":"<Button />"}',
    },
    {
        input: '```json\n{"jsxCode":"<Button />"}',
        expected: '{"jsxCode":"<Button />"}',
    },
    {input: '```json\n{bad}\n```', expected: '{bad}'},
    {input: '  No result  ', expected: 'No result'},
    {input: '{"jsxCode":', expected: '{"jsxCode":'},
    {input: '}', expected: '}'},
    {input: '{}\n{}', expected: '{}\n{}'},
];

for (const {input, expected} of cases) {
    test(`extractAgentJson: ${input}`, () => {
        assert.equal(extractAgentJson(input), expected);
    });
}
