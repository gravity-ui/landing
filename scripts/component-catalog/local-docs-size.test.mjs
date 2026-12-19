import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';
import test from 'node:test';

// The server parses these files with MDX while rendering a page. A machine translation
// once padded a table row to a million characters, and parsing it froze the server.
const MAX_LINE_LENGTH = 20_000;
const docsRoot = 'src/content/local-docs';

test('local docs have no runaway lines', () => {
    const offenders = readdirSync(docsRoot, {recursive: true})
        .filter((file) => file.endsWith('.md'))
        .flatMap((file) =>
            readFileSync(path.join(docsRoot, file), 'utf8')
                .split('\n')
                .map((line, index) => ({file, line: index + 1, length: line.length}))
                .filter(({length}) => length > MAX_LINE_LENGTH),
        )
        .map(({file, line, length}) => `${file}:${line} is ${length} characters long`);

    assert.deepEqual(offenders, []);
});
