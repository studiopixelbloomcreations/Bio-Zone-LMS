import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tseslint from "typescript-eslint";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    languageOptions: {
      parserOptions: {
        project: true,
      },
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  rules: {
    // Allow @/ aliases in imports
    "import/no-restricted-paths": ["error", {
      zones: [
        {
          zone: "@",
          target: [
            "*.{ts,tsx}",
            "!**/node_modules/**",
          ],
        },
      ],
    }],
  },
]);

export default eslintConfig;