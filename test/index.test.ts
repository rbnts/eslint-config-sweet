import path from "node:path";
import { ESLint } from "eslint";
import { describe, expect, test } from "vitest";

const eslint = new ESLint();
const lintResults = await eslint.lintFiles("test/fixtures");
const results = new Map(lintResults.map(result => [path.basename(result.filePath), result]));

const messages = (
  fixture: string,
  ruleId: string
) => results.get(fixture)?.messages.filter(item => item.ruleId === ruleId) ?? [];

describe.each([
  "browser.js",
  "cjs.cjs",
  "ts.ts",
  "module.js",
  "vite.config.js",
  ".prettierrc.js"
])("fixtures: %s", fixture => {
  test("parses without fatal errors", () => {
    expect(results.get(fixture)?.fatalErrorCount).toBe(0);
  });

  test("uses no deprecated rules", () => {
    expect(results.get(fixture)?.usedDeprecatedRules).toStrictEqual([]);
  });
});

describe("ignores", () => {
  test.each([
    "dist/x.js",
    "build/x.js",
    "out/x.js",
    "public/x.js"
  ])("ignores: %s", async file => {
    expect(await eslint.isPathIgnored(file)).toBe(true);
  });

  test("lints: .github/x.js", async () => {
    expect(await eslint.isPathIgnored(".github/x.js")).toBe(false);
  });
});

describe("module", () => {
  test("finds: unicorn/no-top-level-side-effects", () => {
    expect(messages("module.js", "unicorn/no-top-level-side-effects")).not.toStrictEqual([]);
  });

  test("finds: no-undef for node globals", () => {
    expect(messages("module.js", "no-undef").map(item => item.message)).toContain("'process' is not defined.");
  });

  test("finds no: unicorn/single-line-block-comment-style", () => {
    expect(messages("module.js", "unicorn/single-line-block-comment-style")).toStrictEqual([]);
  });
});

describe.each(["vite.config.js", ".prettierrc.js"])("config file: %s", fixture => {
  test("finds no: unicorn/no-top-level-side-effects", () => {
    expect(messages(fixture, "unicorn/no-top-level-side-effects")).toStrictEqual([]);
  });

  test("finds no: no-undef", () => {
    expect(messages(fixture, "no-undef")).toStrictEqual([]);
  });
});

describe("browser", () => {
  test.each([
    "no-alert",
    "no-duplicate-imports",
    "no-unused-vars",
    "unicorn/no-unsafe-dom-html",
    "unicorn/consistent-function-style",
    "regexp/prefer-w",
    "@stylistic/arrow-parens",
    "@stylistic/list-style",
    "@stylistic/padding-line-between-statements",
    "@stylistic/quotes"
  ])("finds: %s", ruleId => {
    expect(messages("browser.js", ruleId)).not.toStrictEqual([]);
  });

  test("finds: no-undef for browser globals", () => {
    expect(messages("browser.js", "no-undef").map(item => item.message)).toContain("'window' is not defined.");
  });
});

describe("cjs", () => {
  test("finds: unicorn/prefer-node-protocol", () => {
    expect(messages("cjs.cjs", "unicorn/prefer-node-protocol")).not.toStrictEqual([]);
  });

  test("finds no: unicorn/prefer-module", () => {
    expect(messages("cjs.cjs", "unicorn/prefer-module")).toStrictEqual([]);
  });

  test("finds: no-undef only for browser globals", () => {
    expect(messages("cjs.cjs", "no-undef").map(item => item.message)).toStrictEqual(["'window' is not defined."]);
  });

  test("finds: unused disable directive", () => {
    const message = results.get("cjs.cjs")?.messages.find(item => item.ruleId === null && item.message.startsWith("Unused eslint-disable directive"));

    expect(message).toBeDefined();
  });
});

describe("ts", () => {
  test.each([
    "@typescript-eslint/no-non-null-assertion",
    "@typescript-eslint/no-unused-vars",
    "@typescript-eslint/array-type",
    "@stylistic/type-annotation-spacing"
  ])("finds: %s", ruleId => {
    expect(messages("ts.ts", ruleId)).not.toStrictEqual([]);
  });

  test("finds no: no-unused-vars", () => {
    expect(messages("ts.ts", "no-unused-vars")).toStrictEqual([]);
  });

  test("uses: ts variants of all active core rules", async () => {
    const config = await eslint.calculateConfigForFile("x.ts");
    const tsRules = Object.entries(config?.plugins["@typescript-eslint"]?.rules ?? {});
    const baseRules = tsRules.flatMap(([name, rule]) => {
      const documentation = rule.meta?.docs;

      if (!documentation || rule.meta?.deprecated || !("extendsBaseRule" in documentation) || !documentation.extendsBaseRule) {
        return [];
      }

      return typeof documentation.extendsBaseRule === "string" ? documentation.extendsBaseRule : name;
    });

    expect(baseRules.filter(name => config?.rules?.[name]?.[0])).toStrictEqual([]);
  });
});

describe.each([
  "x.tsx",
  "x.svelte",
  "x.vue",
  "x.astro"
])("typescript: %s", async file => {
  const config = await eslint.calculateConfigForFile(file);

  test("uses: @typescript-eslint/no-unused-vars", () => {
    expect(config?.rules?.["@typescript-eslint/no-unused-vars"]?.[0]).toBe(2);
  });

  test("uses no: no-undef", () => {
    expect(config?.rules?.["no-undef"]?.[0]).toBe(0);
  });

  test("uses: extraFileExtensions", () => {
    expect(config?.languageOptions).toHaveProperty(["parserOptions", "extraFileExtensions"], [
      ".svelte",
      ".vue",
      ".astro"
    ]);
  });
});

describe("svelte", async () => {
  const config = await eslint.calculateConfigForFile("x.svelte");

  test("uses no: unicorn/no-top-level-assignment-in-function", () => {
    expect(config?.rules?.["unicorn/no-top-level-assignment-in-function"]?.[0]).toBe(0);
  });
});

describe("fixes", async () => {
  const code = `/**
 * Returns a label.
 * @param {boolean} loud - Whether to shout.
 * @returns {string} The label.
 */
export const label = loud => {
  /* volume */
  let text;

  if (loud) {
    text = "LOUD";
  } else {
    text = "quiet";
  }

  return text;
};
`;
  const fixed = await new ESLint({ fix: true }).lintText(code, { filePath: "x.js" });

  test("leaves no messages without circular fixes", () => {
    expect(fixed.at(0)?.messages).toStrictEqual([]);
  });
});
