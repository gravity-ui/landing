import type {PlaygroundExamplePresetId} from '../constants/playground';

// Paste the complete App.tsx for each example here. Empty entries use live generation.
const examplePresetCode: Record<PlaygroundExamplePresetId, string> = {
    dashboard: '',
    landing: '',
    admin: '',
};

export function getPlaygroundExampleCode(id: unknown) {
    if (typeof id === 'string' && Object.hasOwn(examplePresetCode, id)) {
        return examplePresetCode[id as PlaygroundExamplePresetId].trim();
    }
    return undefined;
}
