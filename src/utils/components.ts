import {Component, libs} from '../content/components';

export const getLibComponents = (libId?: string): Component[] => {
    const config = libs.find((lib) => lib.id === libId);

    if (!config) {
        throw new Error(`Can't find config for lib with id – ${libId}`);
    }

    const components = config.components;

    if (!components) {
        throw new Error(`Can't find components for lib with id – ${libId}`);
    }

    return components;
};

const REPO_BASE_REGEX = /^(https:\/\/raw\.githubusercontent\.com\/([^/]+\/[^/]+)\/([^/]+))/;

const README_REGEX =
    /^\/gravity-ui\/([^/]+)\/[^/]+\/src\/components\/(?:controls\/|legacy\/)?([^/.]+)(?:\/README(?:-[a-z]+)?\.md)?\/?$/i;

const ruAnchors: Record<string, string> = {
    'avatar#properties': '#свойства',
    'popup#placement': '#расположение',
};

export function getRouteFromReadmeUrl(readmeUrl: string, locale = 'en') {
    const url = new URL(readmeUrl, 'https://gravity-ui.com');
    if (url.origin !== 'https://raw.githubusercontent.com') return undefined;
    const match = url.pathname.match(README_REGEX);
    if (!match) return undefined;

    const [, repoName, componentName] = match;
    const id = toKebabCase(componentName);
    const prefix = locale === 'en' ? '' : `/${locale}`;
    const anchor = locale === 'ru' && repoName === 'uikit' ? ruAnchors[id + url.hash] : undefined;
    return `${prefix}/components/${repoName}/${id}${url.search}${anchor ?? url.hash}`;
}

export function resolveReadmeLink(link: string, contentReadmeUrl: string, locale = 'en'): string {
    if (link.startsWith('#')) return link;

    const repo = contentReadmeUrl.match(REPO_BASE_REGEX);
    if (!repo) return link;
    const [, base, githubId, branch] = repo;
    const url = new URL(link.startsWith('/src/') ? base + link : link, contentReadmeUrl);
    const route = getRouteFromReadmeUrl(url.href, locale);
    if (route) return route;

    if (url.href.startsWith(base + '/src/')) {
        const path = url.href.slice(base.length);
        const view = /\.[\w-]+$/.test(url.pathname) ? 'blob' : 'tree';
        return `https://github.com/${githubId}/${view}/${branch}${path}`;
    }
    return link;
}

export function getReadmeAssetsBasePath(contentReadmeUrl: string): string | undefined {
    const url = new URL(contentReadmeUrl);

    if (url.hostname !== 'raw.githubusercontent.com') {
        return undefined;
    }

    return `${url.origin}${url.pathname.slice(0, url.pathname.lastIndexOf('/') + 1)}`;
}

function toKebabCase(input: string) {
    return Array.from(input)
        .map((char, i) => {
            if (char === char.toUpperCase()) {
                return (i === 0 ? '' : '-') + char.toLowerCase();
            } else {
                return char;
            }
        })
        .join('');
}
