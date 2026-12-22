export const PLAYGROUND_PROMPT_MAX_LENGTH = 200;
export const PLAYGROUND_GENERATION_TIMEOUT_MS = 60_000;

export const PLAYGROUND_EXAMPLE_PRESET_IDS = ['dashboard', 'landing', 'admin'] as const;

export type PlaygroundExamplePresetId = (typeof PLAYGROUND_EXAMPLE_PRESET_IDS)[number];

export type PlaygroundGenerationResult = {
    jsxCode: string;
    cssCode?: string;
};
