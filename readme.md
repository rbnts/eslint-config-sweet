# eslint-config-sweet

[![latest version](https://npmx.dev/api/registry/badge/version/eslint-config-sweet)](https://npmx.dev/eslint-config-sweet)
[![npm downloads](https://npmx.dev/api/registry/badge/downloads/eslint-config-sweet)](https://npmx.dev/eslint-config-sweet)
[![typescript types](https://npmx.dev/api/registry/badge/types/eslint-config-sweet)](https://npmx.dev/eslint-config-sweet)
[![license](https://npmx.dev/api/registry/badge/license/eslint-config-sweet)](https://npmx.dev/eslint-config-sweet)

> ESLint [shareable config](https://eslint.org/docs/latest/extend/shareable-configs) for the most sweet-ass JavaScript and TypeScript. 🤙🏼

## Installation

```console
npm i -D eslint typescript eslint-config-sweet
```

## Usage

To use the package, follow the ESLint docs about [integrating shareable configs](https://eslint.org/docs/latest/use/configure/configuration-files#using-a-shareable-configuration-package).

```js
import { defineConfig } from "eslint/config";
import sweet from "eslint-config-sweet";

export default defineConfig(sweet);
```

`sweet` adds Node globals to config files and `.cjs` files. For everything else, install [`globals`](https://www.npmjs.com/package/globals) and [add the ones](https://eslint.org/docs/latest/use/configure/language-options#predefined-global-variables) of the environment your code runs in:

```js
import { defineConfig } from "eslint/config";
import sweet from "eslint-config-sweet";
import globals from "globals";

export default defineConfig(
  sweet,
  {
    files: ["src/**"],
    languageOptions: {
      globals: globals.browser
    }
  }
);
```

`sweet` ignores `dist`, `build`, `out`, and `public` folders. To also skip everything in your `.gitignore`, [include it](https://eslint.org/docs/latest/use/configure/ignore#including-gitignore-files) in your config:

```js
import { fileURLToPath } from "node:url";
import { defineConfig, includeIgnoreFile } from "eslint/config";
import sweet from "eslint-config-sweet";

const gitignorePath = fileURLToPath(new URL(".gitignore", import.meta.url));

export default defineConfig(
  includeIgnoreFile(gitignorePath, { gitignoreResolution: true }),
  sweet
);
```

## Svelte, Vue, and Astro

`sweet` applies its TypeScript rules to `.svelte`, `.vue`, and `.astro` files, as well as `.tsx`. ESLint can't parse framework files on its own, so add the framework's ESLint plugin, which brings the parser. Put it after `sweet`, and hand it the TypeScript parser for the script blocks. For Svelte, adapted from the [`eslint-plugin-svelte` guide](https://sveltejs.github.io/eslint-plugin-svelte/user-guide/):

```console
npm i -D eslint-plugin-svelte typescript-eslint
```

```js
import { defineConfig } from "eslint/config";
import sweet from "eslint-config-sweet";
import svelte from "eslint-plugin-svelte";
import ts from "typescript-eslint";

export default defineConfig(
  sweet,
  svelte.configs.recommended,
  {
    files: ["**/*.svelte", "**/*.svelte.ts", "**/*.svelte.js"],
    languageOptions: {
      parserOptions: {
        parser: ts.parser
      }
    }
  }
);
```

For Vue and Astro, set `parserOptions.parser` the same way, as described in the [`eslint-plugin-vue`](https://eslint.vuejs.org/user-guide/#how-to-use-a-custom-parser) and [`astro-eslint-parser`](https://github.com/ota-meshi/astro-eslint-parser#readme) docs. `sweet` already sets `projectService` and `extraFileExtensions`.

## Pro Tip for VS Code

To make your experience even better, Microsoft has added a rad feature to VS Code that makes cleaning up `import` and `export` statements a breeze! Go to your user settings via `⌘ + ⇧ + p`, then type `user json`, and hit enter. Add `"source.organizeImports": "explicit"` to `"editor.codeActionsOnSave"` as seen [here in the VS Code docs](https://code.visualstudio.com/docs/typescript/typescript-refactoring#_code-actions-on-save), and save that bad boy.

Boom, VS Code will now automatically remove unused `import`s and `export`s, as well as sort them for ya! 🤙🏼

## How will my code look when using this?

Sweet, man. That's the point. On a more serious note though: It mostly enforces consistency, even though it may not look like it the first few moments. It will make your code feel more lightweight and nudge you towards using more modern APIs and good practices, while maintaining readability and keeping complexity down.

## Nice to know

`sweet` may clash with your [Prettier](https://prettier.io/) setup. If you want to use both side-by-side, there's [`eslint-config-prettier`](https://github.com/prettier/eslint-config-prettier). It turns off cosmetic rules from [`eslint-stylistic`](https://github.com/eslint-stylistic/eslint-stylistic), [`typescript-eslint`](https://github.com/typescript-eslint/typescript-eslint), and [`eslint-plugin-unicorn`](https://github.com/sindresorhus/eslint-plugin-unicorn), which are all part of this package.

## License

[MIT](https://opensource.org/license/MIT)
