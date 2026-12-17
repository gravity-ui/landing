import {createAppAuth} from '@octokit/auth-app';
import {Octokit} from '@octokit/rest';

import {UPSTREAM_OWNER, UPSTREAM_REPO} from './config';
import {fetchWithConnectRetry} from './github-fetch';

const USER_AGENT = 'gravity-ui-landing-themes';

// The key of the app whose client id is GITHUB_OAUTH_CLIENT_ID. When that is the app Landing
// already reads GitHub with, its key (GITHUB_APP_PRIVATE_KEY) is reused and no other is needed.
const getPrivateKeySource = () =>
    process.env.THEMES_GITHUB_APP_PRIVATE_KEY || process.env.GITHUB_APP_PRIVATE_KEY || '';

// A key is stored either as PEM (possibly with escaped line breaks in a one-line env value)
// or as base64 of the PEM.
function readPrivateKey() {
    const value = getPrivateKeySource();
    if (value.includes('-----BEGIN')) {
        return value.replace(/\\n/g, '\n');
    }
    return Buffer.from(value, 'base64').toString('utf8');
}

let installationId: Promise<number> | undefined;

// The app is installed on the gallery repository; asking GitHub for that installation keeps
// its id out of the configuration, where it could point to another installation.
function getInstallationId(auth: {appId: string; privateKey: string}) {
    if (!installationId) {
        const app = new Octokit({
            authStrategy: createAppAuth,
            auth,
            userAgent: USER_AGENT,
            request: {fetch: fetchWithConnectRetry, timeout: 15000},
        });
        installationId = app.apps
            .getRepoInstallation({owner: UPSTREAM_OWNER, repo: UPSTREAM_REPO})
            .then(({data}) => data.id);
        // A failed lookup (the app is not installed yet) is retried by the next submission.
        installationId.catch(() => {
            installationId = undefined;
        });
    }
    return installationId;
}

// The GitHub App that owns theme submissions: it signs visitors in and, as an installation in
// the gallery repository, creates their branches. One client id serves both: GitHub recommends
// it over the app id as the issuer of the app's tokens, so the two cannot point to different
// apps. The app needs write access to contents and pull requests of that repository only. The
// app that the rest of Landing reads GitHub with (GITHUB_APP_ID) has no write access and is
// not used.
export async function createAppOctokit() {
    const auth = {
        appId: process.env.GITHUB_OAUTH_CLIENT_ID ?? '',
        privateKey: readPrivateKey(),
    };
    return new Octokit({
        authStrategy: createAppAuth,
        auth: {...auth, installationId: await getInstallationId(auth)},
        userAgent: USER_AGENT,
        request: {fetch: fetchWithConnectRetry, timeout: 15000},
    });
}
