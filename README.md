# Test Automation Framework

End-to-end UI tests for [SauceDemo](https://github.com/saucelabs/sample-app-web), built with TypeScript, Playwright, and Cucumber.js.

This repository is under construction. Planned work and its status are on the [project board](https://github.com/orgs/Automation-Testing-Laboratory/projects/1); [docs/handbook/board.md](docs/handbook/board.md) explains how it works.

## Run the tests locally

You need Docker with Compose v2 and Node.js 24.15 or later (`.nvmrc` has the exact version).

```bash
git clone https://github.com/Automation-Testing-Laboratory/test-automation-framework.git && cd test-automation-framework
npm ci
npx playwright install chromium
docker compose up -d --wait
npm test
```

The application runs at http://127.0.0.1:3000. To stop it, run `docker compose down`.

## Commands

| Command                             | Purpose                                                       |
| ----------------------------------- | ------------------------------------------------------------- |
| `npm run check`                     | All quality gates: lint, formatting, types, and feature files |
| `npm run fix`                       | Fix lint and formatting problems                              |
| `npm test`                          | Run every scenario                                            |
| `npm run test:smoke`                | Run the `@smoke` scenarios                                    |
| `npm test -- --tags "@id:AUTH-001"` | Run one scenario by its ID                                    |
| `npm run report`                    | Build the Allure report. Open it with `npx allure open`       |

Exit code 0 means passed. Any other code means failed.

`.env.example` holds the default settings. A variable in your shell replaces the default, for example `HEADLESS=false npm test` in Bash.

## Read the report of a pull request

Each pull request that runs scenarios has one Allure report, also when a scenario fails. GitHub keeps it for 14 days.

```bash
gh run download <run-id> --name allure-report --dir allure-report
npx allure open allure-report
```

A failed scenario has a screenshot and a Playwright trace. CI retries a failed scenario once, and the report shows both attempts.

SauceDemo is made by Sauce Labs and is available under the MIT License. This project is not affiliated with Sauce Labs.
