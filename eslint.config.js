import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      // Base
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],

      // Quality
      "no-unused-vars": "warn", // This rule warns if there are any - how surprising - unused variables
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_" },
      ],
      // This one will be cool for production, but turning it off until then.
      "no-console": ["warn", { allow: ["warn", "error"] }],
      eqeqeq: ["error", "always"], // This forces the developer(s) to always use strict comparison

      // TypeScript security
      "@typescript-eslint/no-explicit-any": "warn", // This warns if I were to use :any as a type
      "@typescript-eslint/explicit-function-return-type": "warn", // Every function must have an explicit return type
      "@typescript-eslint/no-floating-promises": "error", // There should not be any unhandled Promise-s

      // React specific
      "react/jsx-filename-extension": [1, { extensions: [".tsx"] }],
      "react/prop-types": "off", // ha TypeScript van

      // JSX and aesthetics
      "react/jsx-props-no-spreading": "error", // Props can't be used via spreading, only explicitly with their types
      "react/function-component-definition": [
        // Defines how functions should be implemented
        2,
        {
          namedComponents: "arrow-function",
          unnamedComponents: "arrow-function",
        },
      ],

      // import routes
      "import/extensions": "off", // No extensions needed when importing, not sure this one is needed as I never really got any errors for not using extensions, maybe this is turned off by default? Have to ask G-Dog
      "import/prefer-default-export": "true", // If there is one thing being imported from a file, use default import

      // Prettier integration
      "prettier/prettier": ["error"],
    },
  }
);
