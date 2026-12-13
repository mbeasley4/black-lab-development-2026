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
    "dist/**",
    "playwright-report/**",
    "test-results/**",
  ]),
  {
    rules: {
      // Apostrophes and quotes in JSX text render correctly; escaping them
      // only makes long copy harder to read and edit.
      "react/no-unescaped-entities": "off",
    },
  },
]);

export default eslintConfig;
