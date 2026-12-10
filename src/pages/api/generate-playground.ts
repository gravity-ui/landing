import type {NextApiRequest, NextApiResponse} from 'next';
import OpenAI, {APIConnectionTimeoutError} from 'openai';

import {PLAYGROUND_PROMPT_MAX_LENGTH} from '../../constants/playground';
import type {PlaygroundGenerationResult} from '../../constants/playground';
import {getPlaygroundExamplePreset} from '../../data/playgroundExamples';

const AGENT_TIMEOUT_MS = 60_000;

function getAdditionalDependencies(value: unknown): Record<string, string> | undefined {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return undefined;
    }

    return Object.fromEntries(
        Object.entries(value).filter(([, version]) => typeof version === 'string'),
    );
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

    const examplePreset = getPlaygroundExamplePreset(req.body?.examplePresetId);
    if (examplePreset) {
        return res.status(200).json(examplePreset);
    }

    const {
        AI_STUDIO_PLAYGROUND_AGENT_API_KEY: apiKey,
        AI_STUDIO_PLAYGROUND_AGENT_BASE_URL: baseURL,
        AI_STUDIO_PLAYGROUND_AGENT_PROJECT_ID: projectId,
        AI_STUDIO_PLAYGROUND_AGENT_ID: promptId,
    } = process.env;

    if (!apiKey || !baseURL || !projectId || !promptId) {
        return res.status(503).json({error: 'Playground generation is not configured'});
    }

    try {
        const client = new OpenAI({
            apiKey,
            baseURL,
            defaultHeaders: {'OpenAI-Project': projectId},
            timeout: AGENT_TIMEOUT_MS,
            maxRetries: 0,
        });
        const response = await client.responses.create({
            prompt: {id: promptId},
            input: input.trim(),
        });

        const result = JSON.parse(response.output_text) as Partial<
            Record<keyof PlaygroundGenerationResult, unknown>
        > | null;
        const jsxCode = result?.jsxCode;
        const cssCode = result?.cssCode;
        if (typeof jsxCode !== 'string' || !jsxCode.trim()) {
            return res.status(502).json({error: 'The agent did not return playground code'});
        }

        const responseBody: PlaygroundGenerationResult = {
            jsxCode,
            cssCode: typeof cssCode === 'string' ? cssCode : undefined,
            additionalDependencies: getAdditionalDependencies(result?.additionalDependencies),
        };
        return res.status(200).json(responseBody);
    } catch (error) {
        if (error instanceof APIConnectionTimeoutError) {
            return res.status(504).json({error: 'The playground agent timed out'});
        }

        return res.status(502).json({error: 'Playground generation failed'});
    }
}
