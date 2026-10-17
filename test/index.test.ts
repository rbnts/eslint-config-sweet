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

  test("finds: @stylistic/object-property-newline", () => {
    expect(findMessage(results, "@stylistic/object-property-newline")).toBeDefined();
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
});
