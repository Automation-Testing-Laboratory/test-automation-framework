# Test Automation Framework

[![Main](https://github.com/Automation-Testing-Laboratory/test-automation-framework/actions/workflows/main.yml/badge.svg?branch=main)](https://github.com/Automation-Testing-Laboratory/test-automation-framework/actions/workflows/main.yml) [![Nightly](https://github.com/Automation-Testing-Laboratory/test-automation-framework/actions/workflows/nightly.yml/badge.svg?branch=main)](https://github.com/Automation-Testing-Laboratory/test-automation-framework/actions/workflows/nightly.yml)

**[Open the public report](https://automation-testing-laboratory.github.io/test-automation-framework/)**: the last nightly full run in Chromium, Firefox, and WebKit, with the history of earlier nightly runs.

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

Each pull request that runs scenarios has one Allure report, also when a scenario fails. Each push to `main` starts a full run in Chromium, which has a report too. Each night, a full run in Chromium, Firefox, and WebKit gives one report. The planned time is 02:17 WIB (19:17 UTC), but [the run can start late](#limits). GitHub keeps a report for 14 days.

To find the run ID of the last push to `main`, run `gh run list --workflow main.yml --limit 1`. For the last nightly run, use `nightly.yml`.

```bash
gh run download <run-id> --name allure-report --dir allure-report
npx allure open allure-report
```

A failed scenario has a screenshot and a Playwright trace. CI retries a failed scenario once, and the report shows both attempts.

## Architecture

```mermaid
flowchart TD
  features["features/<br/>business behaviour in Gherkin"] --> steps["src/steps/<br/>assertions"]
  steps --> flows["src/flows/<br/>actions that cross pages"]
  steps --> pages["src/pages/<br/>locators and actions of one page"]
  flows --> pages
  fixtures["src/fixtures/<br/>test data, validated with Zod"] --> steps
  support["src/support/<br/>browser lifecycle, network rules, configuration"] --> steps
  pages --> app["SauceDemo in Docker"]
  support -. "blocks requests<br/>to other hosts" .-> app
```

Each layer has one reason to change. For example, a new locator changes only a file in `src/pages/`, and ESLint rejects a locator in a step or a flow. The rules of each layer are in [AGENTS.md](AGENTS.md#layers).

## Pipeline

```mermaid
flowchart TB
  subgraph pr["Pull request"]
    direction LR
    prGates["Quality gates"] --> prImage["Build the image"] --> prSmoke["Smoke"] --> prFull["Full run<br/>Chromium, 2 shards"] --> prReport["Report"] --> prStatus["Final status"]
  end
  subgraph main["Push to main"]
    direction LR
    mainImage["Build the image"] --> mainFull["Full run<br/>Chromium, 2 shards"] --> mainReport["Report"]
  end
  subgraph nightly["Nightly or manual"]
    direction LR
    nightlyImage["Build the image"] --> nightlyFull["Full run<br/>3 browsers, 2 shards each"] --> nightlyReport["Report with history"] --> nightlyDeploy["Deploy to GitHub Pages"]
  end
  pr ~~~ main ~~~ nightly
```

- Each workflow builds the application image once, and all its test jobs use that image.
- On a pull request, the full run starts only after the smoke scenarios pass. If one of the two runs fails, the report is still built, and the final status is red.
- Only the nightly workflow publishes the public report, and only from `main`. A red full run is published too, and its workflow stays red.
- If a nightly test job ran no scenario, the workflow is red and the public report does not change. Without this rule, a report without one browser could look green.

## Decisions

| Choice                                            | Alternative                                               | Reason                                                                                                         | Trade-off                                                                                              |
| ------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Cucumber.js ([ADR-0001][adr-1])                   | `playwright-bdd`                                          | The runner is not tied to one browser tool, so API and mobile tests can use it later                           | We manage the browser lifecycle, traces, and screenshots                                               |
| Pinned SauceDemo in Docker ([ADR-0002][adr-2])    | The live site                                             | The application cannot change between two runs                                                                 | We maintain a Dockerfile, and we do not see changes in the live site                                   |
| One repository with one package                   | A monorepo with workspaces, or a repository per test type | Only web tests exist, so there is nothing to separate yet                                                      | Mobile, API, or performance tests can need a split, because they get their own tools                   |
| Ultracite presets for ESLint, Prettier, Stylelint | A manual ESLint setup                                     | The presets give strict rules for TypeScript and Playwright, and we maintain only our own rules and exceptions | The plugins are extra packages, an update can change rules, and some rules must be off for Cucumber.js |

[adr-1]: docs/adr/0001-cucumber-js-as-bdd-runner.md
[adr-2]: docs/adr/0002-pinned-application-in-docker.md

## Why these seven scenarios

The scenarios cover the flows where a failure costs the most: access control and checkout first, then the steps that lead to an order.

| Risk                                                  | Impact | Scenario        |
| ----------------------------------------------------- | ------ | --------------- |
| A customer cannot log in, so nothing else works       | High   | `AUTH-001`      |
| A locked-out user gets in after the error message     | High   | `AUTH-002`      |
| A wrong password is accepted                          | High   | `AUTH-003`      |
| A customer cannot order, or the total does not add up | High   | `CHECKOUT-001`  |
| An order is accepted without a name or a postal code  | High   | `CHECKOUT-002`  |
| The cart badge does not match the cart                | Medium | `CART-001`      |
| Products are in the wrong price order                 | Medium | `INVENTORY-001` |

`AUTH-002` also opens the inventory directly, because the application sets the session cookie before it rejects the user.

## Add a scenario

This example adds a check of the product order by name.

1. Write the behaviour in a feature file, without buttons, selectors, or URLs. Add one suite tag (`@smoke`, `@negative`, or `@regression`) and the next free ID. The feature tag is at the top of the file.

   ```gherkin
   # features/inventory.feature
   @regression @id:INVENTORY-002
   Scenario: Products are sorted by name from Z to A
     Given the customer is logged in
     When the customer sorts the products by name from Z to A
     Then the first product is "Test.allTheThings() T-Shirt (Red)"
   ```

2. Run `npm run check`. It fails and names the scenario with undefined steps.
3. Add the locators and actions to the page. Use `getByTestId` first, then `getByRole`. Use CSS only when neither is available. `getByTestId` reads the `data-test` attribute.

   ```ts
   // src/pages/inventory-page.ts, with the other fields
   readonly names: Locator;

   // in the constructor
   this.names = page.getByTestId("inventory-item-name");

   // with the other methods
   async sortByNameZToA() {
     await this.sortMenu.selectOption("za");
   }
   ```

4. Add the steps. Use an `async function`, not an arrow function, because a step needs `this`. Put test data in `src/fixtures/`.

   ```ts
   // src/steps/inventory-steps.ts
   When(
     "the customer sorts the products by name from Z to A",
     async function (this: E2eWorld) {
       await this.inventoryPage.sortByNameZToA();
     }
   );

   Then(
     "the first product is {string}",
     async function (this: E2eWorld, name: string) {
       await expect(this.inventoryPage.names.first()).toHaveText(name);
     }
   );
   ```

5. Start the application with `docker compose up -d --wait`. Then run the scenario alone: `npm test -- --tags "@id:INVENTORY-002"`.
6. Change the expected result to a wrong value and run it again. It must fail. Then undo the change.
7. Run `npm test`, then `npm run check`. Both must pass.

Add a flow in `src/flows/` only when two callers need the same actions across pages. A new feature tag also needs a change in `scripts/check-features.ts` and `GLOSSARY.md`.

## PoC and company

This project is a proof of concept (PoC) with a third-party application. In a company, the tests usually check an application that changes each day. The layers and the scenarios can stay the same, but two parts of the pipeline change.

| Question                  | This PoC                                                                                      | In a company                                                                                  |
| ------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Who builds the image?     | This repository builds it from a pinned commit of SauceDemo                                   | The pipeline of the application builds it once and pushes it to a registry. The tests pull it |
| What triggers a full run? | A pull request or a push to `main` in this repository, a nightly schedule, and a manual start | A new version of the application, a change to the tests, and a nightly schedule               |

## Out of scope

| Not included                                                            | Add it when                                                               |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Other SauceDemo users, product details, logout, and cart after a reload | A defect is found there, or a change to the pinned version affects it     |
| API and performance tests                                               | The project tests an application with its own backend                     |
| Mobile tests and mobile emulation                                       | The project tests a mobile application or a mobile layout                 |
| Visual and accessibility tests                                          | The project tests an application whose design or access has rules to meet |
| Branded browsers, such as Google Chrome and Microsoft Edge              | A user reports a failure that occurs only in a branded browser            |
| SonarQube, paid services, and larger CI runners                         | The current checks miss a real problem, or the pipeline is too slow       |
| AI agents, MCP configuration, and LLM calls in the tests                | An ADR accepts them                                                       |

## Limits

- Two shards prove the design, but this suite does not need them. In [one full run on `main`](https://github.com/Automation-Testing-Laboratory/test-automation-framework/actions/runs/52237634231), the scenarios took 3 and 4 seconds of jobs that took 46 and 64 seconds. The rest is setup.
- SauceDemo has no backend API. The tests cannot prepare data or check a result through an API, so each scenario uses only the user interface.
- GitHub can start a scheduled workflow late. [The first scheduled nightly run](https://github.com/Automation-Testing-Laboratory/test-automation-framework/actions/runs/52432870646) started at 09:24 WIB, about 7 hours after the planned time.
- GitHub disables scheduled workflows in a public repository after 60 days without activity. The nightly run then stops until a person enables it again.

SauceDemo is made by Sauce Labs and is available under the MIT License. This project is not affiliated with Sauce Labs.
