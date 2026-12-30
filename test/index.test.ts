import { ESLint } from "eslint";
import { describe, expect, test } from "vitest";

const eslint = new ESLint();

const findMessage = (
  results: ESLint.LintResult[],
  ruleId: string
) => results.at(0)?.messages.find(item => item.ruleId === ruleId);

describe.each([
  "browser.js",
  "cjs.cjs",
  "ts.ts",
  "module.js",
  "vite.config.js",
  ".prettierrc.js"
])("fixtures: %s", async fixture => {
  const results = await eslint.lintFiles(`./test/fixtures/${fixture}`);

  test("parses without fatal errors", () => {
    expect(results.at(0)?.fatalErrorCount).toBe(0);
  });

  test("uses no deprecated rules", () => {
    expect(results.at(0)?.usedDeprecatedRules).toStrictEqual([]);
  });
});

describe("ignores", () => {
  test.each([
    "dist/x.js",
    "build/x.js",
    "out/x.js",
    "public/x.js"
  ])("ignores: %s", async path => {
    expect(await eslint.isPathIgnored(path)).toBe(true);
  });

  test("lints: .github/x.js", async () => {
    expect(await eslint.isPathIgnored(".github/x.js")).toBe(false);
  });
});

describe("module", async () => {
  const results = await eslint.lintFiles("./test/fixtures/module.js");

  test("finds: unicorn/no-top-level-side-effects", () => {
    expect(findMessage(results, "unicorn/no-top-level-side-effects")).toBeDefined();
  });

  test("finds: no-undef for node globals", () => {
    const messages = results.at(0)?.messages.filter(item => item.ruleId === "no-undef");

    expect(messages?.map(item => item.message)).toContain("'process' is not defined.");
  });

  test("finds no: unicorn/single-line-block-comment-style", () => {
    expect(findMessage(results, "unicorn/single-line-block-comment-style")).toBeUndefined();
  });
});

describe.each(["vite.config.js", ".prettierrc.js"])("config file: %s", async fixture => {
  const results = await eslint.lintFiles(`./test/fixtures/${fixture}`);

  test("finds no: unicorn/no-top-level-side-effects", () => {
    expect(findMessage(results, "unicorn/no-top-level-side-effects")).toBeUndefined();
  });

  test("finds no: no-undef", () => {
    expect(findMessage(results, "no-undef")).toBeUndefined();
  });
});

describe("browser", async () => {
  const results = await eslint.lintFiles("./test/fixtures/browser.js");

  test("finds: no-alert", () => {
    expect(findMessage(results, "no-alert")).toBeDefined();
  });

  test("finds: no-unused-vars", () => {
    expect(findMessage(results, "no-unused-vars")).toBeDefined();
  });

  test("finds: unicorn/no-unsafe-dom-html", () => {
    expect(findMessage(results, "unicorn/no-unsafe-dom-html")).toBeDefined();
  });

  test("finds: unicorn/consistent-function-style", () => {
    expect(findMessage(results, "unicorn/consistent-function-style")).toBeDefined();
  });

  test("finds: @stylistic/list-style", () => {
    expect(findMessage(results, "@stylistic/list-style")).toBeDefined();
  });

  test("finds: @stylistic/padding-line-between-statements", () => {
    expect(findMessage(results, "@stylistic/padding-line-between-statements")).toBeDefined();
  });

  test("finds: @stylistic/quotes", () => {
    expect(findMessage(results, "@stylistic/quotes")).toBeDefined();
  });

  test("finds: no-undef for browser globals", () => {
    const messages = results.at(0)?.messages.filter(item => item.ruleId === "no-undef");

    expect(messages?.map(item => item.message)).toContain("'window' is not defined.");
  });
});

describe("browser: v34", async () => {
  const results = await eslint.lintFiles("./test/fixtures/browser.js");

  test("finds: @stylistic/arrow-parens", () => {
    expect(findMessage(results, "@stylistic/arrow-parens")).toBeDefined();
  });

  test("finds: regexp/prefer-w", () => {
    expect(findMessage(results, "regexp/prefer-w")).toBeDefined();
  });

  test("finds: no-duplicate-imports", () => {
    expect(findMessage(results, "no-duplicate-imports")).toBeDefined();
  });
});

describe("cjs", async () => {
  const results = await eslint.lintFiles("./test/fixtures/cjs.cjs");

  test("finds: unicorn/prefer-node-protocol", () => {
    expect(findMessage(results, "unicorn/prefer-node-protocol")).toBeDefined();
  });

  test("finds no: unicorn/prefer-module", () => {
    expect(findMessage(results, "unicorn/prefer-module")).toBeUndefined();
  });

  test("finds: no-undef only for browser globals", () => {
    const messages = results.at(0)?.messages.filter(item => item.ruleId === "no-undef");

    expect(messages?.map(item => item.message)).toStrictEqual(["'window' is not defined."]);
  });

  test("finds: unused disable directive", () => {
    const message = results.at(0)?.messages.find(item => item.ruleId === null && item.message.startsWith("Unused eslint-disable directive"));

    expect(message).toBeDefined();
  });
});

describe("ts", async () => {
  const results = await eslint.lintFiles("./test/fixtures/ts.ts");

  test("finds: @typescript-eslint/no-non-null-assertion", () => {
    expect(findMessage(results, "@typescript-eslint/no-non-null-assertion")).toBeDefined();
  });

  test("finds: @typescript-eslint/no-unused-vars", () => {
    expect(findMessage(results, "@typescript-eslint/no-unused-vars")).toBeDefined();
  });

  test("finds: @stylistic/type-annotation-spacing", () => {
    expect(findMessage(results, "@stylistic/type-annotation-spacing")).toBeDefined();
  });

  test("finds: @typescript-eslint/array-type", () => {
    expect(findMessage(results, "@typescript-eslint/array-type")).toBeDefined();
  });

  test("finds no: no-unused-vars", () => {
    expect(findMessage(results, "no-unused-vars")).toBeUndefined();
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
])("typescript: %s", async path => {
  const config = await eslint.calculateConfigForFile(path);

  test("uses: @typescript-eslint/no-unused-vars", () => {
    expect(config?.rules?.["@typescript-eslint/no-unused-vars"]?.[0]).toBe(2);
  });

  test("uses: extraFileExtensions", () => {
    expect(config?.languageOptions.parserOptions).toHaveProperty("extraFileExtensions", [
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
  const results = await new ESLint({ fix: true }).lintText(code, { filePath: "x.js" });

  test("leaves no messages without circular fixes", () => {
    expect(results.at(0)?.messages).toStrictEqual([]);
  });
});
