import {BREAKPOINTS} from '@gravity-ui/page-constructor';
import prettierConfig from '@gravity-ui/prettier-config';
import sdk from '@stackblitz/sdk';
import rootPackageJson from 'package.json';

import {scopePackages, uikit8ScopePackages} from './scope-packages';

const {dependencies, devDependencies} = rootPackageJson;

const playgroundDependencyVersions: Record<
    'uikit7' | 'uikit8',
    Readonly<Record<string, string>>
> = {
    uikit7: {
        '@gravity-ui/charts': dependencies['@gravity-ui/charts'],
    },
    uikit8: {
        '@gravity-ui/aikit': '^3',
        '@gravity-ui/blog-constructor': '^12',
        '@gravity-ui/chartkit': '^9',
        '@gravity-ui/charts': '^2',
        '@gravity-ui/components': '^5',
        '@gravity-ui/dashkit': '^11',
        '@gravity-ui/date-components': '^5',
        '@gravity-ui/date-utils': dependencies['@gravity-ui/date-utils'],
        '@gravity-ui/dialog-fields': '^7',
        '@gravity-ui/dynamic-forms': '^6',
        '@gravity-ui/graph': '^1',
        '@gravity-ui/illustrations': '^3',
        '@gravity-ui/navigation': '^8',
        '@gravity-ui/page-constructor': '^9',
        '@gravity-ui/table': '^2',
    },
};

const packageJsonBase = {
    name: 'gravity-ui-live-editor',
    private: true,
    scripts: {start: 'vite'},
    dependencies: {
        react: dependencies.react,
        'react-dom': dependencies['react-dom'],
        '@gravity-ui/uikit': dependencies['@gravity-ui/uikit'],
    },
    devDependencies: {
        '@types/react': devDependencies['@types/react'],
        '@types/react-dom': devDependencies['@types/react-dom'],
        typescript: dependencies.typescript,
        prettier: devDependencies.prettier,
        '@gravity-ui/tsconfig': devDependencies['@gravity-ui/tsconfig'],
        vite: '^8.0.0',
        '@vitejs/plugin-react': '^6.0.0',
    },
};

const tsconfig = {
    extends: '@gravity-ui/tsconfig/tsconfig',
    compilerOptions: {
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'Bundler',
        jsx: 'react-jsx',
        noEmit: true,
        types: ['vite/client'],
    },
    include: ['src'],
};

const prettierrc = {
    ...prettierConfig,
    // Overrides do not work in Stackblitz, so we need to remove them
    overrides: undefined,
};

const indexHtml = `
<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Gravity UI Live Editor</title>
    </head>
    <body>
        <div id="root"></div>
        <script type="module" src="/src/main.tsx"></script>
    </body>
</html>
`;

const getMain = (provider: 'Provider' | 'ThemeProvider') => `
import React from 'react';
import ReactDOM from 'react-dom/client';
import {${provider}} from '@gravity-ui/uikit';
import '@gravity-ui/uikit/styles/fonts.css';
import '@gravity-ui/uikit/styles/styles.css';
import App from './App';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <${provider} theme="dark">
            <div className="container">
                <App />
            </div>
        </${provider}>
    </React.StrictMode>,
);
`;

const styles = `
.container {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
    flex-wrap: wrap;
    row-gap: 20px;
}

.container > * {
    margin: 0 8px;
}

@media (max-width: ${BREAKPOINTS.lg - 1}px) {
    .container {
        flex-direction: column;
        align-items: center;
    }

    .container > * {
        margin-top: 16px;
    }

    .container > *:first-child {
        margin-top: 0;
    }
}
`;

const viteConfig = `
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
});
`;

const uikit8Version = dependencies['@gravity-ui/uikit-v8'].replace('npm:@gravity-ui/uikit@', '');
const uikit8Peers: Record<string, Record<string, string>> = {
    '@gravity-ui/uikit/legacy': {
        '@hello-pangea/dnd': dependencies['@hello-pangea/dnd'],
        'react-window': dependencies['react-window'],
        'react-virtualized-auto-sizer': dependencies['react-virtualized-auto-sizer'],
    },
    '@gravity-ui/uikit/hello-pangea-dnd': {
        '@hello-pangea/dnd': dependencies['@hello-pangea/dnd'],
    },
    '@gravity-ui/uikit/virtualizer': {
        '@tanstack/react-virtual': dependencies['@tanstack/react-virtual'],
    },
};

function openStackblitz({
    source,
    uikit8 = false,
    extraStyles,
    includePlaygroundDependencies = false,
}: {
    source: string;
    uikit8?: boolean;
    extraStyles?: string;
    includePlaygroundDependencies?: boolean;
}) {
    const packageJson = {
        ...packageJsonBase,
        ...(uikit8 &&
            process.env.NODE_ENV === 'development' && {
                // TODO: Remove the @uiw/react-color override once npm install succeeds without it in StackBlitz.
                overrides: {'@uiw/react-color': '2.10.6'},
            }),
        dependencies: {
            ...packageJsonBase.dependencies,
            ...getExtraDependencies({source, uikit8, includePlaygroundDependencies}),
            ...(uikit8 && {'@gravity-ui/uikit': uikit8Version}),
        },
    };

    sdk.openProject(
        {
            title: 'Gravity UI live editor',
            description: 'Generated from landing live editor',
            template: 'node',
            files: {
                'package.json': JSON.stringify(packageJson, null, 4),
                'tsconfig.json': JSON.stringify(tsconfig, null, 4),
                '.prettierrc': JSON.stringify(prettierrc, null, 4),
                'index.html': indexHtml.trim(),
                'src/main.tsx': getMain(uikit8 ? 'Provider' : 'ThemeProvider').trim(),
                'src/App.tsx': source.trim(),
                'src/styles.css': [styles.trim(), extraStyles?.trim()].filter(Boolean).join('\n\n'),
                'vite.config.ts': viteConfig.trim(),
            },
        },
        {
            openFile: 'src/App.tsx',
            newWindow: true,
        },
    );
}

function getExtraDependencies({
    source,
    uikit8,
    includePlaygroundDependencies,
}: {
    source: string;
    uikit8: boolean;
    includePlaygroundDependencies: boolean;
}): Record<string, string> {
    const extra: Record<string, string> = {};
    const playgroundVersions = playgroundDependencyVersions[uikit8 ? 'uikit8' : 'uikit7'];
    const scopePackageNames = Object.values(
        uikit8 ? {...scopePackages, ...uikit8ScopePackages} : scopePackages,
    );
    for (const specifier of collectImportSpecifiers(source)) {
        if (uikit8) {
            Object.assign(extra, uikit8Peers[specifier]);
        }
        const packageName = getPackageName(specifier);

        if (!packageName || packageName in packageJsonBase.dependencies) {
            continue;
        }

        if (includePlaygroundDependencies && Object.hasOwn(playgroundVersions, packageName)) {
            extra[packageName] = playgroundVersions[packageName];
            continue;
        }

        const inScope = scopePackageNames.some(
            (s) => specifier === s || specifier.startsWith(`${s}/`),
        );

        if (!inScope) {
            continue;
        }

        if (isProjectDependency(packageName)) {
            extra[packageName] = dependencies[packageName];
        }
    }

    return extra;
}

// import {Button} from '@gravity-ui/uikit' -> '@gravity-ui/uikit'
// import '@gravity-ui/uikit/styles/styles.css' -> '@gravity-ui/uikit/styles/styles.css'
const patterns = [/\bfrom\s+['"]([^'"]+)['"]/g, /\bimport\s+['"]([^'"]+)['"]/g];

function collectImportSpecifiers(source: string): string[] {
    const result = new Set<string>();

    for (const regexp of patterns) {
        let match: RegExpExecArray | null = regexp.exec(source);

        while (match !== null) {
            result.add(match[1]);
            match = regexp.exec(source);
        }
    }

    return Array.from(result);
}

// '@gravity-ui/uikit/styles/styles.css' -> '@gravity-ui/uikit'
// 'react-dom/client' -> 'react-dom'
// './App' -> undefined
function getPackageName(specifier: string): string | undefined {
    if (!specifier || specifier.startsWith('.') || specifier.startsWith('/')) {
        return undefined;
    }

    if (specifier.startsWith('@')) {
        const parts = specifier.split('/');
        return parts.length >= 2 ? `${parts[0]}/${parts[1]}` : undefined;
    }

    const slash = specifier.indexOf('/');

    return slash === -1 ? specifier : specifier.slice(0, slash);
}

function isProjectDependency(name: string): name is keyof typeof dependencies {
    return name in dependencies;
}

export {openStackblitz};
