import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import regexp from "eslint-plugin-regexp";
import unicorn from "eslint-plugin-unicorn";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import ts from "typescript-eslint";

export default defineConfig(
  globalIgnores(
    [
      "**/dist/",
      "**/build/",
      "**/out/",
      "**/public/"
    ],
    "ignores"
  ),
  {
    name: "linter-options",
    linterOptions: {
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error"
    }
  },
  {
    name: "vanilla",
    rules: {
      // https://eslint.org/docs/latest/rules/#possible-problems
      "array-callback-return": "error",
      "no-await-in-loop": "error",
      "no-constructor-return": "error",
      "no-duplicate-imports": "error",
      "no-inner-declarations": "error",
      "no-promise-executor-return": "error",
      "no-self-compare": "error",
      "no-template-curly-in-string": "error",
      "no-unmodified-loop-condition": "error",
      "no-unreachable-loop": "error",
      "no-use-before-define": "error",
      "require-atomic-updates": "error",

      // https://eslint.org/docs/latest/rules/#suggestions
      "accessor-pairs": "error",
      "arrow-body-style": "error",
      "block-scoped-var": "error",
      "camelcase": "error",
      "class-methods-use-this": "error",
      "complexity": "error",
      "consistent-return": "error",
      "curly": "error",
      "default-case": "error",
      "default-case-last": "error",
      "default-param-last": "error",
      "eqeqeq": "error",
      "grouped-accessor-pairs": "error",
      "guard-for-in": "error",
      "max-classes-per-file": "error",
      "max-depth": "error",
      "max-lines-per-function": "error",
      "max-nested-callbacks": "error",
      "max-params": "error",
      "max-statements": "error",
      "new-cap": "error",
      "no-alert": "error",
      "no-array-constructor": "error",
      "no-bitwise": "error",
      "no-caller": "error",
      "no-console": "error",
      "no-continue": "error",
      "no-div-regex": "error",
      "no-else-return": "error",
      "no-empty-function": "error",
      "no-eq-null": "error",
      "no-eval": "error",
      "no-extend-native": "error",
      "no-extra-bind": "error",
      "no-extra-label": "error",
      "no-implicit-coercion": "error",
      "no-implicit-globals": "error",
      "no-implied-eval": "error",
      "no-inline-comments": "error",
      "no-iterator": "error",
      "no-label-var": "error",
      "no-labels": "error",
      "no-lone-blocks": "error",
      "no-lonely-if": "error",
      "no-loop-func": "error",
      "no-multi-assign": "error",
      "no-multi-str": "error",
      "no-new": "error",
      "no-new-func": "error",
      "no-new-wrappers": "error",
      "no-object-constructor": "error",
      "no-octal-escape": "error",
      "no-param-reassign": "error",
      "no-plusplus": "error",
      "no-proto": "error",
      "no-return-assign": "error",
      "no-script-url": "error",
      "no-sequences": "error",
      "no-shadow": "error",
      "no-throw-literal": "error",
      "no-undef-init": "error",
      "no-unneeded-ternary": "error",
      "no-unused-expressions": "error",
      "no-useless-call": "error",
      "no-useless-computed-key": "error",
      "no-useless-constructor": "error",
      "no-useless-rename": "error",
      "no-useless-return": "error",
      "no-var": "error",
      "object-shorthand": [
        "error",
        "properties"
      ],
      "one-var": [
        "error",
        "never"
      ],
      "prefer-const": "error",
      "prefer-destructuring": "error",
      "prefer-exponentiation-operator": "error",
      "prefer-object-has-own": "error",
      "prefer-object-spread": "error",
      "prefer-promise-reject-errors": "error",
      "prefer-rest-params": "error",
      "prefer-spread": "error",
      "prefer-template": "error",
      "require-await": "error",
      "symbol-description": "error",
      "yoda": "error"
    }
  },
  {
    name: "plugins",
    extends: [
      js.configs.recommended,
      unicorn.configs.recommended,
      regexp.configs.recommended,
      stylistic.configs.customize({
        semi: true,
        braceStyle: "1tbs",
        commaDangle: "never",
        jsx: false
      })
    ],
    rules: {
      "@stylistic/arrow-parens": [
        "error",
        "as-needed"
      ],
      "@stylistic/curly-newline": [
        "error",
        {
          minElements: 1
        }
      ],
      "@stylistic/function-call-spacing": "error",
      "@stylistic/lines-around-comment": [
        "error",
        {
          allowBlockStart: true,
          allowObjectStart: true,
          allowArrayStart: true,
          allowClassStart: true
        }
      ],
      "@stylistic/multiline-comment-style": "error",
      "@stylistic/newline-per-chained-call": "error",
      "@stylistic/no-confusing-arrow": "error",
      "@stylistic/no-extra-semi": "error",
      "@stylistic/padding-line-between-statements": [
        "error",
        {
          blankLine: "always",
          prev: "*",
          next: "return"
        },
        {
          blankLine: "always",
          prev: [
            "const",
            "let"
          ],
          next: "*"
        },
        {
          blankLine: "any",
          prev: [
            "const",
            "let"
          ],
          next: [
            "const",
            "let"
          ]
        },
        {
          blankLine: "always",
          prev: "*",
          next: "multiline-block-like"
        },
        {
          blankLine: "always",
          prev: "multiline-block-like",
          next: "*"
        }
      ],
      "@stylistic/quotes": [
        "error",
        "double",
        {
          avoidEscape: true,
          allowTemplateLiterals: "never"
        }
      ],
      "@stylistic/semi-style": "error",
      "@stylistic/switch-colon-spacing": "error",

      "regexp/prefer-named-capture-group": "error",

      "unicorn/consistent-boolean-name": "off",
      "unicorn/consistent-destructuring": "error",
      "unicorn/consistent-function-style": [
        "error",
        {
          default: "arrow-function",
          namedFunctions: "arrow-function",
          namedExports: "arrow-function",
          callbacks: "arrow-function",
          objectProperties: "arrow-function",
          reassignedVariables: "arrow-function",
          typedVariables: "arrow-function"
        }
      ],
      "unicorn/max-nested-calls": "off",
      "unicorn/no-asterisk-prefix-in-documentation-comments": "off",
      "unicorn/no-named-default": "off",
      "unicorn/no-null": "off",
      "unicorn/no-unsafe-dom-html": "error",
      "unicorn/prefer-default-parameters": [
        "error",
        {
          checkFallbackExpressions: false
        }
      ],
      "unicorn/prefer-early-return": "off",
      "unicorn/prefer-number-coercion": "off",
      "unicorn/prefer-ternary": "off",
      "unicorn/single-line-block-comment-style": [
        "error",
        "single-line"
      ]
    }
  },
  {
    name: "typescript",
    files: [
      "**/*.{ts,mts,cts,tsx}",
      "**/*.{svelte,vue,astro}"
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: [
          ".svelte",
          ".vue",
          ".astro"
        ]
      }
    },
    extends: [
      ts.configs.strictTypeChecked,
      ts.configs.stylisticTypeChecked
    ],
    rules: {
      // upstream scopes these to ts files only, sfc files need them too
      ...ts.configs.eslintRecommended.rules,
      "@typescript-eslint/array-type": [
        "error",
        {
          default: "array-simple"
        }
      ],
      "class-methods-use-this": "off",
      "@typescript-eslint/class-methods-use-this": "error",
      "consistent-return": "off",
      "@typescript-eslint/consistent-return": "error",
      "@typescript-eslint/consistent-type-assertions": [
        "error",
        {
          assertionStyle: "never"
        }
      ],
      "@typescript-eslint/consistent-type-exports": "error",
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          fixStyle: "inline-type-imports"
        }
      ],
      "default-param-last": "off",
      "@typescript-eslint/default-param-last": "error",
      "@typescript-eslint/explicit-member-accessibility": "error",
      "max-params": "off",
      "@typescript-eslint/max-params": "error",
      "@typescript-eslint/member-ordering": "error",
      "@typescript-eslint/method-signature-style": "error",
      "@typescript-eslint/no-import-type-side-effects": "error",
      "no-shadow": "off",
      "@typescript-eslint/no-shadow": "error",
      "@typescript-eslint/no-unnecessary-parameter-property-assignment": "error",
      "@typescript-eslint/no-unnecessary-qualifier": "error",
      "no-use-before-define": "off",
      "@typescript-eslint/no-use-before-define": "error",
      "@typescript-eslint/no-useless-empty-export": "error",
      "no-unused-private-class-members": "off",
      "@typescript-eslint/no-unused-private-class-members": "error",
      "prefer-destructuring": "off",
      "@typescript-eslint/prefer-destructuring": "error",
      "@typescript-eslint/prefer-enum-initializers": "error",
      "@typescript-eslint/prefer-readonly": "error",
      "@typescript-eslint/promise-function-async": "error",
      "@typescript-eslint/strict-void-return": "error",
      "@typescript-eslint/switch-exhaustiveness-check": "error"
    }
  },
  {
    name: "svelte",
    files: ["**/*.svelte"],
    rules: {
      "unicorn/no-top-level-assignment-in-function": "off"
    }
  },
  {
    name: "config-files",
    files: [
      "**/*.config.*",
      "**/.*rc.*"
    ],
    rules: {
      "unicorn/no-top-level-side-effects": "off"
    }
  },
  {
    name: "node",
    files: [
      "**/*.config.*",
      "**/.*rc.*",
      "**/*.cjs"
    ],
    languageOptions: {
      globals: globals.node
    }
  }
);
