import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Git-ignored: the old system's private data and one-off checks on it (never part of the app).
    "legacy-data/**",
  ]),
  // `const { row_seq, ...rest } = row` takes a field out on purpose: the named field is not an unused variable.
  { rules: { "@typescript-eslint/no-unused-vars": ["warn", { ignoreRestSiblings: true }] } },
  // A blank line between groups of code: after "use client" and the imports, and around every block (function, if,
  // for, try…) and multi-line statement. npm run lint -- --fix adds them; Prettier keeps them.
  {
    rules: {
      "padding-line-between-statements": [
        "warn",
        { blankLine: "always", prev: "directive", next: "*" },
        { blankLine: "any", prev: "directive", next: "directive" },
        { blankLine: "always", prev: "import", next: "*" },
        { blankLine: "any", prev: "import", next: "import" },
        {
          blankLine: "always",
          prev: ["block-like", "multiline-const", "multiline-let", "multiline-expression"],
          next: "*",
        },
        {
          blankLine: "always",
          prev: "*",
          next: ["block-like", "multiline-const", "multiline-let", "multiline-expression"],
        },
      ],
    },
  },
  // CommonJS scripts (.cjs) load modules with require(); that is their module system, not a style choice.
  { files: ["**/*.cjs"], rules: { "@typescript-eslint/no-require-imports": "off" } },
]);

export default eslintConfig;
