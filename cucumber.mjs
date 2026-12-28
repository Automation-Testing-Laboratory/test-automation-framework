export default {
  // The Allure reporter needs its own file, or it hides the summary on stdout.
  format: [
    "summary",
    ["allure-cucumberjs/reporter", "reports/allure-formatter.log"],
  ],
  formatOptions: {
    // The report uses this label to separate the browsers. See allurerc.mjs.
    globalLabels: { browser: process.env.BROWSER },
    labels: [{ name: "id", pattern: [/^@id:(?<id>.+)$/u] }],
    resultsDir: "allure-results",
  },
  import: ["src/support/**/*.ts", "src/steps/**/*.ts"],
  parallel: 2,
  paths: ["features/**/*.feature"],
};
