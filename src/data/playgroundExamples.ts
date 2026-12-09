import type {PlaygroundExamplePresetId, PlaygroundGenerationResult} from '../constants/playground';

// Paste the complete App.tsx and any additional CSS here. Empty JSX uses live generation.
const examplePresets: Record<PlaygroundExamplePresetId, PlaygroundGenerationResult> = {
    dashboard: {jsxCode: '', cssCode: ''},
    landing: {jsxCode: '', cssCode: ''},
    admin: {jsxCode: '', cssCode: ''},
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
