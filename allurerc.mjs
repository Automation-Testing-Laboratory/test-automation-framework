import { defineConfig } from "allure";

export default defineConfig({
  // The first matching rule wins, so the order matters. See GLOSSARY.md.
  categories: [
    {
      matchers: {
        message:
          /unlisted host|ERR_CONNECTION|NS_ERROR_|Could not connect to server/iu,
      },
      name: "Environment failure",
    },
    {
      matchers: {
        message:
          /element\(s\) not found|Timeout \d+ms exceeded|strict mode violation|function timed out/iu,
      },
      name: "Locator/timing failure",
    },
    {
      matchers: { message: /expect\(/iu },
      name: "Product defect",
    },
  ],
  // Without this rule, Allure shows the same scenario in two browsers as a retry.
  dynamicEnvironments: { label: "browser" },
  historyLimit: 20,
  historyPath: "./history.jsonl",
  name: "SauceDemo E2E",
  output: "./allure-report",
  plugins: { awesome: { options: { reportLanguage: "en" } } },
});
