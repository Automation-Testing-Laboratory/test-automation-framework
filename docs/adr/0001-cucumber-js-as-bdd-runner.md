# Use Cucumber.js as the BDD runner, not playwright-bdd

This repository starts with UI tests and will grow to API and mobile tests. We run Gherkin with Cucumber.js and use Playwright only as a browser library, so the runner is not tied to one browser tool. `playwright-bdd` generates Playwright Test files from the features, so every layer would depend on the Playwright Test runner.

## Consequences

- We lose the built-in Playwright Test features: fixtures, browser projects, and automatic traces. `src/support/` manages the browser lifecycle, traces, and screenshots instead.
- Assertions still use `expect` from `@playwright/test`, which works outside the Playwright Test runner.
- A `--dry-run` in Cucumber.js always exits with code 0, so a separate script checks for undefined steps.
