import type {NextApiRequest, NextApiResponse} from 'next';
import OpenAI, {APIConnectionTimeoutError, RateLimitError} from 'openai';

import {
    getProjectFiles,
    playgroundDependencyVersions,
} from '../../components/MDXRenderer/Sandbox/stackblitz';
import {
    PLAYGROUND_GENERATION_TIMEOUT_MS,
    PLAYGROUND_PROMPT_MAX_LENGTH,
} from '../../constants/playground';
import type {PlaygroundGenerationResult} from '../../constants/playground';
import {extractAgentJson} from '../../utils/extractAgentJson';

const OUTPUT_LOG_PREVIEW_LENGTH = 200;

const projectFiles = getProjectFiles({source: '', uikit8: true});

function isValidComponent(libId: unknown, title: unknown) {
    return (
        typeof libId === 'string' &&
        /^[a-z0-9-]{1,50}$/.test(libId) &&
        typeof title === 'string' &&
        /^[A-Za-z][A-Za-z0-9 ]{0,79}$/.test(title)
    );
}

function getProjectContextPrompt({
    files,
    additionalDependencies,
    userRequest,
}: {
    files: Readonly<Record<string, string>>;
    additionalDependencies: Readonly<Record<string, string>>;
    userRequest: string;
}): string {
    const formattedFiles = Object.entries(files)
        .map(([path, content]) => `### ${path}\n\n\`\`\`\n${content}\n\`\`\``)
        .join('\n\n');
    const formattedAdditionalDependencies = JSON.stringify(additionalDependencies, null, 4);

    return `## Existing project files

${formattedFiles}

## Additional dependencies installed automatically when imported in src/App.tsx

\`\`\`
${formattedAdditionalDependencies}
\`\`\`

## User request

${JSON.stringify(userRequest)}`;
}

function getAgentOutputPreview(output: string): string {
    // Keep enough of the response to identify common format errors without logging the entire output.
    return output.slice(0, OUTPUT_LOG_PREVIEW_LENGTH);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({error: 'Method not allowed'});
    }

    const input = req.body?.input;
    if (typeof input !== 'string' || !input.trim() || input.length > PLAYGROUND_PROMPT_MAX_LENGTH) {
        return res.status(400).json({error: 'Invalid playground prompt'});
    }

    const {
        AI_STUDIO_PLAYGROUND_AGENT_API_KEY: apiKey,
        AI_STUDIO_PLAYGROUND_AGENT_BASE_URL: baseURL,
        AI_STUDIO_PLAYGROUND_AGENT_PROJECT_ID: projectId,
        AI_STUDIO_PLAYGROUND_AGENT_ID: promptId,
    } = process.env;

    if (!apiKey || !baseURL || !projectId || !promptId) {
        // eslint-disable-next-line no-console
        console.error('Playground generation is not configured', {
            hasApiKey: Boolean(apiKey),
            hasBaseURL: Boolean(baseURL),
            hasProjectId: Boolean(projectId),
            hasPromptId: Boolean(promptId),
        });
        return res.status(503).json({error: 'Playground generation is not configured'});
    }

    try {
        const {libId, componentTitle} = req.body;
        let userRequest = input.trim();
        if (libId !== undefined || componentTitle !== undefined) {
            if (!isValidComponent(libId, componentTitle)) {
                return res.status(400).json({error: 'Invalid playground component'});
            }
            userRequest = `Review the documentation for ${componentTitle} from @gravity-ui/${libId}, then build an example using it: ${userRequest}`;
        }

        const client = new OpenAI({
            apiKey,
            baseURL,
            defaultHeaders: {'OpenAI-Project': projectId},
            timeout: PLAYGROUND_GENERATION_TIMEOUT_MS,
            maxRetries: 0,
        });
        const response = await client.responses.create({
            prompt: {id: promptId},
            input: getProjectContextPrompt({
                files: projectFiles,
                additionalDependencies: playgroundDependencyVersions.uikit8,
                userRequest,
            }),
        });

        let result: Partial<Record<keyof PlaygroundGenerationResult, unknown>> | null;
        try {
            // The agent may wrap JSON in a Markdown code block and add commentary,
            // so we extract the JSON before parsing it. We avoid strict json_schema
            // output because it can prevent the agent from calling tools in AI Studio.
            // https://aistudio.yandex.ru/ru/docs/ai-studio/qa/#json
            result = JSON.parse(extractAgentJson(response.output_text));
        } catch (error) {
            // eslint-disable-next-line no-console
            console.error('Failed to parse playground agent output:', error, {
                outputPreview: getAgentOutputPreview(response.output_text),
            });
            return res.status(502).json({error: 'Playground generation failed'});
        }

        const jsxCode = result?.jsxCode;
        const cssCode = result?.cssCode;
        if (typeof jsxCode !== 'string' || !jsxCode.trim()) {
            // eslint-disable-next-line no-console
            console.error('The playground agent did not return valid jsxCode');
            return res.status(502).json({error: 'The agent did not return playground code'});
        }

        // The agent can return "PLACEHOLDER" as jsxCode, but it does not produce a runnable playground.
        if (jsxCode.trim() === 'PLACEHOLDER') {
            // eslint-disable-next-line no-console
            console.error('The playground agent returned PLACEHOLDER instead of jsxCode', {
                outputPreview: getAgentOutputPreview(response.output_text),
            });
            return res.status(502).json({error: 'The agent did not return playground code'});
        }

        const responseBody: PlaygroundGenerationResult = {
            jsxCode,
            cssCode: typeof cssCode === 'string' ? cssCode : undefined,
        };
        return res.status(200).json(responseBody);
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error in playground generation API:', error);

        if (error instanceof RateLimitError) {
            return res.status(429).json({error: 'Too many requests'});
        }

        if (error instanceof APIConnectionTimeoutError) {
            return res.status(504).json({error: 'The playground agent timed out'});
        }

        return res.status(502).json({error: 'Playground generation failed'});
    }
}
