# changelog

## v36.0.0 (2026-12-30)

- lint `.svelte`, `.vue`, `.astro` and `.tsx` with the typescript rules again, see readme for the parser setup
- turn off compiler-covered core rules (`no-undef` …) in `.svelte`, `.vue`, `.astro` too
- upgrade `@stylistic/eslint-plugin` to v6, `eslint-plugin-unicorn` to v81, `typescript-eslint`, `eslint-plugin-regexp`, `globals`
- require `eslint@^10.4.0`, matching `eslint-plugin-unicorn`
- replace deprecated `@stylistic` newline rules with `@stylistic/list-style`
- replace `prefer-named-capture-group` with `regexp/prefer-named-capture-group`
- drop `dot-notation`, it clashes with `noPropertyAccessFromIndexSignature` (ts files keep `@typescript-eslint/dot-notation`)
- drop `init-declarations`, it clashes with `no-undef-init` and `unicorn/no-useless-undefined`
- drop `no-underscore-dangle`, it clashes with `unicorn/name-replacements` fixes like `number_`
- drop `prefer-arrow-callback`, it breaks `new`-able `vi.fn(function…)` mocks and `unicorn/consistent-function-style` covers the rest
- drop `@typescript-eslint/no-unsafe-type-assertion`, `consistent-type-assertions` already bans assertions
- allow comments at the start of blocks, objects, arrays and classes, `@stylistic/lines-around-comment` clashed with `@stylistic/padded-blocks`
- turn off `unicorn/no-asterisk-prefix-in-documentation-comments`, it clashes with `@stylistic/multiline-comment-style`
- turn off fallback checks of `unicorn/prefer-default-parameters`, it suggested dropping `?? null` fallbacks
- turn off `unicorn/prefer-number-coercion`, it changes behavior (`Number("16px")` is `NaN`)
- turn off `unicorn/consistent-boolean-name`, `unicorn/max-nested-calls`, `unicorn/prefer-early-return`, `unicorn/prefer-ternary`, too opinionated
- turn off `unicorn/no-top-level-assignment-in-function` in `.svelte` files, it misfires in component scripts
- `unicorn/no-top-level-side-effects` focuses on global mutations since unicorn v79 and no longer reports unknown calls like `config.init()`
- rename config block `globals` to `linter-options`
- add license file
- test for circular fixes and missing ts rule variants

## v35.0.0 (2026-10-17)

- allow single-line block comments again

## v34.0.0 (2026-10-16)

- upgrade `eslint-plugin-unicorn`, `typescript-eslint`, add `eslint-plugin-regexp`
- drop `@e18e/eslint-plugin`, `eslint-plugin-sonarjs`, `eslint-plugin-no-unsanitized`
- remove deprecated rules, prefer ts and unicorn rule variants
- enforce arrow functions (no parens on single params) and blank lines around blocks, before return, after declarations
- adjust quotes, template literals, object props, empty braces, ts array types
- fix global ignores and package types, lint dot-directories, stop linting `.svelte`, `.vue`, `.astro`
- add node globals and allow side effects in config files
- extend tests to cover new rules, ignores and config files

## v33.0.0 (2026-06-06)

- update readme badges
- fix up package.json
- add `@e18e/eslint-plugin`

## v32.0.0 (2026-03-30)

- clean up readme
- upgrade peer deps to `eslint@10`
- upgrade peer deps to `typescript@6`
- drop `eslint-plugin-github`
- upgrade `eslint-plugin-unicorn`
- upgrade `eslint-plugin-sonarjs`
- add rule `@typescript-eslint/no-unused-private-class-members`
- add `eslint-plugin-no-unsanitized`

## v31.0.0 (2026-01-23)

- add rule `@typescript-eslint/member-ordering`
- add rule `@typescript-eslint/strict-void-return`
- add and use `@eslint/config-inspector` as dev dependency

## v30.0.0 (2025-11-22)

- upgrade `eslint-plugin-unicorn`
- add rule `no-unassigned-vars`

## v29.0.0 (2025-09-06)

- use `defineConfig` instead of `config` for ts type of package
  - <https://typescript-eslint.io/packages/typescript-eslint/#config-deprecated>
- upgrade `eslint-plugin-unicorn`

## v28.0.0 (2025-07-21)

- upgrade `eslint-plugin-unicorn`
- remove rule `@typescript-eslint/strict-boolean-expressions`

## v27.0.0 (2025-07-07)

- upgrade `@stylistic/eslint-plugin`
- add rule `@stylistic/semi-style`
- add rule `@stylistic/switch-colon-spacing`
- add rule `sonarjs/no-collapsible-if`
- add rule `sonarjs/prefer-immediate-return`

## v26.0.0 (2025-05-16)

- update `@eslint/js`
- upgrade `eslint-plugin-unicorn`
- update `typescript-eslint`
- clean up deprecated config options
- add rule `@stylistic/func-call-spacing`
- add rule `@typescript-eslint/no-unnecessary-type-conversion`
- add rule `@typescript-eslint/no-unsafe-type-assertion`
- add rule `@typescript-eslint/strict-boolean-expressions`

## v25.0.0 (2025-03-21)

- update `eslint-plugin-github` to v6

## v24.0.0 (2025-02-21)

- update dependencies
- walk back on `@stylistic/newline-per-chained-call`

## v23.0.2 (2025-02-16)

- update `typescript-eslint` to recognize `reportUnusedInlineConfigs` in typings

## v23.0.1 (2025-02-08)

- remove `sonarjs/no-implicit-dependencies` rule

## v23.0.0 (2025-02-08)

- update dependencies
- update a bunch of rules
- re-introduce `eslint-plugin-sonarjs`
- add new `reportUnusedInlineConfigs` config

## v22.1.3 (2025-01-07)

- update dependencies
- drop `@eslint/compat`

## v22.1.2 (2024-12-18)

- `@eslint/compat` is still necessary, see <https://github.com/github/eslint-plugin-github/issues/589>

## v22.1.1 (2024-12-18)

- directly use return type of `config` helper as default export type

## v22.1.0 (2024-12-18)

- add types
- update dependencies
- drop `@eslint/compat`
- drop dependency overrides
- only pack necessary files

## v22.0.0 (2024-10-26)

- move to flat config format
- drop `eslint-plugin-deprecation`
- drop `eslint-plugin-sonarjs`
- drop `eslint-plugin-yml`
- drop `eslint-plugin-jsonc`

## v21.0.0 (2024-07-01)

- this will be the last release supporting `eslint@8`
- upgrade `@stylistic/eslint-plugin`
- upgrade `eslint-plugin-deprecation`
- upgrade `eslint-plugin-github`
- upgrade `eslint-plugin-sonarjs`
- upgrade `eslint-plugin-unicorn`
- add rule `@typescript-eslint/consistent-type-assertions`
- add `extraFileExtensions` to typescript `parserOptions`
- run typescript rules on `vue`, `svelte` and `astro` files

## v20.0.0 (2024-04-05)

- upgrade `eslint-plugin-unicorn`

## v19.0.2 (2024-03-05)

- revert `@typescript-eslint/consistent-type-imports` rule

## v19.0.1 (2024-03-05)

- remove `eslint-plugin-simple-import-sort` in favor of vs code's built-in functionality
- remove `eslint-plugin-unused-imports` in favor of vs code's built-in functionality
- tweak `@typescript-eslint/consistent-type-imports` rule

## v19.0.0 (2024-03-05)

- use `@typescript-eslint/strict-type-checked` config
- add `eslint-plugin-simple-import-sort`
- add `eslint-plugin-unused-imports`
- add `eslint-plugin-yml`
- upgrade `@typescript-eslint/eslint-plugin`
- upgrade `@typescript-eslint/parser`
- rewrite everything in typescript

## v18.0.0 (2023-12-02)

- add `eslint-plugin-github` dependency and rules
- add `eslint-plugin-sonarjs` dependency and rules
- remove `sweet/typescript` entry (always include `ts`)

## v17.0.1 (2023-11-22)

- remove `@stylistic/lines-between-class-members` rule
- remove `@stylistic/object-property-newline` rule

## v17.0.0 (2023-11-21)

- add `@stylistic/eslint-plugin` for formatting rules (just can't get used to `prettier`)

## v16.0.3 (2023-11-21)

- remove native `sort-*` again

## v16.0.2 (2023-11-21)

- remove `no-magic-numbers` again

## v16.0.1 (2023-11-21)

- include required files in npm package

## v16.0.0 (2023-11-21)

- use `prettier` for formatting internally
- remove all deprecated formatting rules from config
- remove `eslint-plugin-perfectionist` again (was too disruptive, after all)
- extend from `eslint:recommended`
- add native `sort-*` rules

## v15.0.0 (2023-11-19)

- add `eslint-plugin-deprecation` dependency
- add `eslint-plugin-perfectionist` dependency
- add `logical-assignment-operators` rule
- add `operator-assignment` rule

## v14.0.0 (2023-11-09)

- the `strict` ts config was a little too strict

## v13.0.0 (2023-11-04)

- require at least `node@18`
- update `@typescript-eslint/eslint-plugin` dependency
- update `@typescript-eslint/parser` dependency
- update `eslint-plugin-unicorn` dependency
- add `eslint-plugin-jsonc` dependency
- loosen `eslint` peer dependency
- loosen `typescript` peer dependency
- directly export `typescript` config

## v12.0.0 (2023-08-23)

- require at least `node@16`
- update `@typescript-eslint/eslint-plugin` dependency
- update `@typescript-eslint/parser` dependency
- update `eslint-plugin-unicorn` dependency
- update `eslint` peer dependency
- update `typescript` peer dependency
- clean up rules
- separate out `typescript` config
- introduce `typescript-typed` config

## v11.0.1 (2023-03-19)

- clean up dependencies
- clean up duplicate config props
- add type hints in config and rule sets

## v11.0.0 (2023-03-18)

- Switch to `plugin:unicorn/recommended` for most rules

## v10.0.0 (2023-03-18)

### Complete re-write

- Drop `eslint-plugin-compat`
- Drop `eslint-plugin-import`
- Drop `eslint-plugin-node`
- Add `@typescript-eslint/eslint-plugin` dependency
- Add `@typescript-eslint/parser` dependency
- Add `typescript` peer dependency
- Upgrade `eslint-plugin-unicorn` dependency
- Upgrade `eslint` peer dependency
- Update rules accordingly
- Drop `sweet/node` entry
- Drop `sweet/web` entry

## v9.0.0 (2022-08-30)

- Add `prefer-logical-operator-over-ternary` rule

## v8.0.1 (2022-01-11)

- Change `no-multiple-empty-lines` rule

## v8.0.0 (2022-01-09)

- Update `engines` in package.json
- Change `no-multiple-empty-lines` rule
- Add `no-array-constructor` rule
- Add `no-eval` rule
- Add `no-new` rule
- Add `no-new-object` rule
- Add `no-new-wrappers` rule
- Add `no-plusplus` rule
- Add `no-proto` rule
- Add `no-return-assign` rule
- Add `no-trailing-spaces` rule
- Add `no-useless-computed-key` rule
- Add `operator-linebreak` rule
- Add `padded-blocks` rule
- Add `unicorn/no-await-expression-member` rule

## v7.0.0 (2021-11-20)

- Upgrade `eslint-plugin-compat`
- Upgrade `eslint-plugin-import`
- Upgrade `eslint-plugin-unicorn`
- Add `unicorn/no-empty-file` rule
- Add `unicorn/no-invalid-remove-event-listener` rule
- Add `unicorn/no-useless-fallback-in-spread` rule
- Add `unicorn/prefer-export-from` rule
- Add `unicorn/template-indent` rule

## v6.0.0 (2021-09-04)

- Upgrade `eslint-plugin-compat`
- Upgrade `eslint-plugin-import`
- Upgrade `eslint-plugin-unicorn`
- Add `unicorn/prefer-at` rule
- Add `unicorn/prefer-prototype-methods` rule
- Add `unicorn/prefer-array-flat-map` rule
- Add `unicorn/prefer-switch` rule
- Add `unicorn/no-nested-ternary` rule
- Add `unicorn/no-useless-spread` rule
- Add `unicorn/no-useless-undefined` rule
- Add `unicorn/no-useless-length-check` rule
- Add `unicorn/prefer-spread` rule
- Add `unicorn/prefer-string-slice` rule

## v5.0.0 (2021-03-26)

- Upgrade `eslint-plugin-unicorn`
- Add `unicorn/consistent-destructuring` rule
- Add `unicorn/no-array-push-push` rule
- Add `unicorn/prefer-array-flat` rule
- Add `unicorn/prefer-array-index-of` rule

## v4.0.0 (2021-01-05)

- Update `eslint-plugin-compat`
- Upgrade `eslint-plugin-unicorn`
- Add `no-lonely-if` rule (`error`)
- Add `unicorn/no-lonely-if` rule (`error`)
- Add `unicorn/empty-brace-spaces` rule (`error`)
- Add `unicorn/prefer-array-some` rule (`error`)
- Add `unicorn/prefer-date-now` rule (`error`)
- Add `unicorn/prefer-default-parameters` rule (`error`)
- Refactor `eslint-plugin-unicorn` rule names

## v3.0.1 (2020-12-01)

- Recognize more config files

## v3.0.0 (2020-11-30)

- Add `unicorn/prefer-ternary` rule
- Always include the file extension except for `js` files
- Make `sweet/web` the default entry (now only `sweet` will do the trick)

## v2.0.1 (2020-10-11)

- Add `.eslintrc.js` to the array of configs in `web.js`

## v2.0.0 (2020-09-29)

- **Added:** `unicorn/prefer-array-find`
- Automatically detect common JS config files and lint them accordingly

## v1.1.0 (2020-06-07)

- Only enforce array item newlines to be consistent (`array-bracket-newline`)
- Only enforce object prop newlines to be consistent (`object-curly-newline`)

## v1.0.0 (2020-06-07)

- **Breaking Change:** Disallow newlines in arrays with less than 3 items (`array-bracket-newline`)
- **Breaking Change:** Disallow newlines in objects with less than 3 props (`object-curly-newline`)
- **Breaking Addition:** Disallow spaces in template tag calls (`template-tag-spacing`)
- **Breaking Addition:** Disallow existence-checking for the length of array-like objects (`unicorn/explicit-length-check`)

## v0.6.2 (2020-06-04)

- Upgrade to `eslint-plugin-unicorn@20.x`
- Reference dependencies more deliberately
