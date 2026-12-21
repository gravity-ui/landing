export function extractAgentJson(output: string): string {
    const text = output.trim();
    const blocks = text.matchAll(/^[ \t]*```([^`\r\n]*)\r?\n([\s\S]*?)^[ \t]*`{3,}[ \t]*$/gm);
    let jsonBlock: string | undefined;
    let plainBlock: string | undefined;

    for (const [, info, content] of blocks) {
        const language = info.trim().toLowerCase();
        if (language === 'json') {
            jsonBlock = content;
        } else if (!language) {
            plainBlock = content;
        }
    }

    const block = jsonBlock ?? plainBlock;
    if (block !== undefined) {
        return block.trim();
    }

    // The agent can introduce a bare JSON object with a line of commentary.
    if (text.endsWith('}') && !text.includes('```')) {
        const objectStart = text.search(/^[ \t]*\{/m);
        if (objectStart > 0) {
            return text.slice(objectStart).trimStart();
        }
    }

    return text;
}
