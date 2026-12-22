export function extractAgentJson(output: string): string {
    const start = output.indexOf('{');
    const end = output.lastIndexOf('}');

    return start !== -1 && end > start ? output.slice(start, end + 1) : output.trim();
}
