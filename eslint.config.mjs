import core from "ultracite/eslint/core";
import playwright from "ultracite/eslint/playwright";
import typeAware from "ultracite/eslint/type-aware";

const locatorCalls =
  "CallExpression[callee.property.name=/^(locator|getBy(TestId|Role|Text|Label|Placeholder|AltText|Title))$/]";

export default [
  // Generated code and other checkouts of this repository.
  { ignores: ["allure-report/", ".claude/"] },
  ...core,
  ...typeAware,
  ...playwright,
  {
    // It contradicts @typescript-eslint/member-ordering on private fields.
    rules: { "unicorn/consistent-class-member-order": "off" },
  },
  {
    // Cucumber needs `this`, top-level registration, and a browser per worker.
    files: ["src/steps/**/*.ts", "src/support/**/*.ts"],
    rules: {
      "func-names": "off",
      "unicorn/no-top-level-assignment-in-function": "off",
      "unicorn/no-top-level-side-effects": "off",
    },
  },
  {
    files: ["*.mjs", "scripts/**/*.ts"],
    rules: { "unicorn/no-top-level-side-effects": "off" },
  },
  {
    files: ["src/steps/**/*.ts", "src/flows/**/*.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { message: "Locators belong in src/pages/.", selector: locatorCalls },
      ],
    },
  },
];
