import { spawnSync } from "node:child_process";

import { browserNames } from "../src/support/config.ts";

const cucumber = "node_modules/@cucumber/cucumber/bin/cucumber.js";

// Every run writes to allure-results, so that one report shows all browsers.
for (const browser of browserNames) {
  console.log(`\n${browser}`);
  const { error, status } = spawnSync(
    process.execPath,
    ["--import", "tsx", cucumber, ...process.argv.slice(2)],
    { env: { ...process.env, BROWSER: browser }, stdio: "inherit" }
  );
  if (error) {
    throw error;
  }
  // Continue after a failure, because the other browsers can still pass.
  if (status !== 0) {
    process.exitCode = 1;
  }
}
