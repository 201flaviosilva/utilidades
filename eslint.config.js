import js from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: ["dist/", "types/", "docs/", "coverage/", "utilidades.wiki/", "_ignore/"],
  },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, ...globals.node },
    },
  },
  {
    files: ["tests/**/*.js"],
    languageOptions: {
      globals: { ...globals.vitest },
    },
  },
];