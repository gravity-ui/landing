import {
    buildThemeMetadata,
    themeBrandColor,
    validateThemePayload,
} from '@gravity-ui/themes/validation';

import {createThemePullRequest, isThemeNameTaken, readUpstreamState} from './github-pr';
import {
    UserSessionExpiredError,
    createUserOctokit,
    fetchGithubProfile,
    getErrorStatus,
} from './oauth';

export class ThemeNameTakenError extends Error {}

export async function submitTheme(token: string, body: unknown) {
    const {meta, theme, userId} = (body ?? {}) as {
        meta?: Record<string, unknown>;
        theme?: unknown;
        userId?: unknown;
    };
    const octokit = createUserOctokit(token);
    try {
        const profile = await fetchGithubProfile(octokit);
        if (profile.id !== userId) throw new UserSessionExpiredError();
        const payload = validateThemePayload(theme);
        const metadata = buildThemeMetadata(
            {...meta, brandColor: themeBrandColor(payload)},
            profile,
        );
        const upstream = await readUpstreamState(octokit);
        if (await isThemeNameTaken(octokit, upstream, metadata)) throw new ThemeNameTakenError();
        return await createThemePullRequest(octokit, profile, upstream, {metadata, payload});
    } catch (error) {
        if (getErrorStatus(error) === 401) throw new UserSessionExpiredError();
        throw error;
    }
}
