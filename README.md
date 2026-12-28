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
| `npm run test:browsers`             | Run every scenario in Chromium, Firefox, and WebKit           |
| `npm test -- --tags "@id:AUTH-001"` | Run one scenario by its ID                                    |
| `npm run report`                    | Build the Allure report. Open it with `npx allure open`       |

Exit code 0 means passed. Any other code means failed.

`.env.example` holds the default settings. A variable in your shell replaces the default, for example `HEADLESS=false npm test` in Bash.

## Run the tests in other browsers

Install the browsers once:

```bash
npx playwright install firefox webkit
```

On Linux, these browsers can need more system packages. To install them too, run `npx playwright install --with-deps firefox webkit`.

To use one browser, set `BROWSER` to `chromium`, `firefox`, or `webkit`, for example `BROWSER=firefox npm test` in Bash.

To see all three browsers in one report, run:

```bash
npm run test:browsers
npm run report
npx allure open
```

The report shows each browser as a separate environment. `npm test` deletes the results of the previous run, so three separate `npm test` runs do not give one report.

## Read a CI report

Each pull request that runs scenarios has one Allure report, also when a scenario fails. Each push to `main` starts a full run in Chromium, which has a report too. Each night at 02:17 WIB (19:17 UTC), a full run in Chromium, Firefox, and WebKit gives one report. GitHub keeps a report for 14 days.

To find the run ID of the last push to `main`, run `gh run list --workflow main.yml --limit 1`. For the last nightly run, use `nightly.yml`.

```bash
gh run download <run-id> --name allure-report --dir allure-report
npx allure open allure-report
```

A failed scenario has a screenshot and a Playwright trace. CI retries a failed scenario once, and the report shows both attempts.

SauceDemo is made by Sauce Labs and is available under the MIT License. This project is not affiliated with Sauce Labs.
