# @gravity-ui/eslint-config

## Requirements

- Node.js `^22.18.0 || >=24.11.0`.
- ESLint `^10.0.0`.

## Install

```
npm install --save-dev eslint @gravity-ui/eslint-config
```

## Usage

Add `eslint.config.js` file in your project with the following content:

```js
import baseConfig from '@gravity-ui/eslint-config';

export default [
  ...baseConfig,
  {
    // ...other config
  },
];
```

Base config also includes TypeScript rules.

### Prettier

If you are using Prettier, add corresponding config:

```js
import baseConfig from '@gravity-ui/eslint-config';
import prettierConfig from '@gravity-ui/eslint-config/prettier';

export default [
  ...baseConfig,
  ...prettierConfig,
  {
    // ...other config
  },
];
```

### a11y

Install `eslint-plugin-jsx-a11y` as a dev dependency if you use the accessibility config. Until the plugin declares ESLint 10 support, add the [npm peer dependency override](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/pull/1081#issuecomment-7435814077) to your project's `package.json` before installing it:

```json
{
  "overrides": {
    "eslint-plugin-jsx-a11y": {
      "eslint": "$eslint"
    }
  }
}
```

Then add the accessibility config:

```js
import baseConfig from '@gravity-ui/eslint-config';
import a11yConfig from '@gravity-ui/eslint-config/a11y';

export default [
  ...baseConfig,
  ...a11yConfig,
  {
    // ...other config
  },
];
```

### Order

if you want to enforce a convention in module import order, add corresponding config:

```js
import baseConfig from '@gravity-ui/eslint-config';
import importOrderConfig from '@gravity-ui/eslint-config/import-order';

export default [
  ...baseConfig,
  ...importOrderConfig,
  {
    // ...other config
  },
];
```

## Migrating from ESLint 9

- Import rules keep their `import/*` IDs. Move custom import settings to the `import-x/*` namespace and use `import-x/resolver-next` for resolver instances.
- The React config now uses `@eslint-react/eslint-plugin`. Update custom `react/*` rules and inline directives to their [`@eslint-react/*` equivalents](https://github.com/Rel1cx/eslint-react), where available. For example, `react/jsx-key` becomes `@eslint-react/no-missing-key`. The `react/prop-types` and `react/sort-comp` overrides are removed. The two React Hooks rules keep their `react-hooks/*` IDs.
