import {createAppAuth} from '@octokit/auth-app';
import {Octokit} from '@octokit/rest';

// The installation of the GitHub App in the gallery repository. It needs write access to
// contents and pull requests there: visitors have none, so the app creates the branch.
export function createAppOctokit() {
    return new Octokit({
        authStrategy: createAppAuth,
        auth: {
            appId: process.env.GITHUB_APP_ID,
            installationId: process.env.GITHUB_APP_INSTALLATION_ID,
            // A key kept in one line of an env file has its line breaks escaped.
            privateKey: process.env.GITHUB_APP_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        },
        userAgent: 'gravity-ui-landing-themes',
        request: {timeout: 15000},
    });
}
