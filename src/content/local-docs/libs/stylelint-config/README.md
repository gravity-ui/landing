# @gravity-ui/stylelint-config

Stylelint configuration for Gravity UI projects.

## Requirements

- Node.js 24.15.0 or later in the 24.x line, or Node.js 26 and later
- Stylelint 18.x
- PostCSS 8.4.29 or later in the 8.x line

## Install

```
npm install --save-dev stylelint postcss @gravity-ui/stylelint-config
```

## Usage

Add `.stylelintrc` file in the project root with the following content:

```json
{
  "extends": "@gravity-ui/stylelint-config"
}
```

### Prettier

If you are using Prettier, extend root config with the additional rules:

```json
{
  "extends": ["@gravity-ui/stylelint-config", "@gravity-ui/stylelint-config/prettier"]
}
```

### Order

If you want to order properties in your css files, extend root config with the additional rules:

```json
{
  "extends": ["@gravity-ui/stylelint-config", "@gravity-ui/stylelint-config/order"]
}
```
