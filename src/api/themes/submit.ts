import {
    buildThemeMetadata,
    themeBrandColor,
    validateThemePayload,
} from '@gravity-ui/themes/validation';

import {createAppOctokit} from './app';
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
    const user = createUserOctokit(token);
    // Only the visitor's token can expire: a 401 for the app is a configuration error.
    const profile = await fetchGithubProfile(user).catch((error: unknown) => {
        if (getErrorStatus(error) === 401) throw new UserSessionExpiredError();
        throw error;
    });
    if (profile.id !== userId) throw new UserSessionExpiredError();
    const payload = validateThemePayload(theme);
    const metadata = buildThemeMetadata({...meta, brandColor: themeBrandColor(payload)}, profile);
    const app = await createAppOctokit();
    const upstream = await readUpstreamState(app);
    if (await isThemeNameTaken(app, upstream, metadata)) throw new ThemeNameTakenError();
    return await createThemePullRequest({app, user}, profile, upstream, {metadata, payload});
}
