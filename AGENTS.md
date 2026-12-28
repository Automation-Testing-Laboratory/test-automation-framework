# Rules for AI agents

These rules apply to every agent and every person who changes this repository. Use the terms in `GLOSSARY.md`. Decisions are in `docs/adr/`. Work is tracked on the board described in `docs/handbook/board.md`. The flow from an idea to a merged pull request is in `docs/handbook/issue-flow.md`.

## Commands

| Command                             | Purpose                                                       |
| ----------------------------------- | ------------------------------------------------------------- |
| `npm run check`                     | All quality gates: lint, formatting, types, and feature files |
| `npm run fix`                       | Fix lint and formatting problems                              |
| `npm test`                          | Run every scenario                                            |
| `npm run test:smoke`                | Run the `@smoke` scenarios                                    |
| `npm run test:browsers`             | Run every scenario in Chromium, Firefox, and WebKit           |
| `npm test -- --tags "@id:AUTH-001"` | Run one scenario by its ID                                    |
| `npm run report`                    | Build the Allure report in `allure-report/`                   |

Exit code 0 means passed. Any other code means failed. The tests need the application: `docker compose up -d --wait`.

## Layers

| Folder          | Owns                                            | Must not contain         |
| --------------- | ----------------------------------------------- | ------------------------ |
| `features/`     | Business behaviour in Gherkin                   | Buttons, selectors, URLs |
| `src/steps/`    | Assertions, calls to flows and pages            | Locators, test data      |
| `src/flows/`    | Actions that cross pages                        | Locators, assertions     |
| `src/pages/`    | Locators and actions of one page                | Business assertions      |
| `src/fixtures/` | Test data, validated with Zod                   | Logic                    |
| `src/support/`  | Browser lifecycle, network rules, configuration | Business rules           |

- Change a locator only in `src/pages/`. ESLint enforces this for steps and flows.
- Prefer `getByTestId`, then `getByRole`. Use CSS only when neither is available.
- Add an abstraction only when two callers need it.

## Scenarios

- Each scenario has exactly one suite tag, one feature tag, and one ID tag, for example `@smoke @auth @id:AUTH-001`.
- A scenario ID never changes, even when the title changes.
- Each scenario must run alone and in any order.

## Code

- Write a step or hook that uses `this` as an `async function`, not an arrow function.
- Wait for a condition. Never use `waitForTimeout` or a sleep.
- Check a rule that must fail the scenario in `AfterStep`, not only in `After`. Allure shows a scenario as passed when only an `After` hook fails.

## Language

- Write everything that you commit or post on GitHub in English: code, comments, scenarios, commit messages, issues, pull requests, and documents.
- Use ASD-STE100 Simplified Technical English where possible, especially in comments and documents:
  - Keep sentences short: 20 words or fewer in procedures, 25 in descriptions.
  - Use the active voice.
  - Write one instruction in each sentence.
  - Use the simple word: "use", not "utilize"; "get", not "retrieve".

## Do not

- Weaken an assertion, add a retry, or skip a scenario to get a green run. Find the cause.
- Turn off a lint rule without approval from a maintainer.
- Copy code, selectors, or data from an employer's project.
- Store a token or password in the repository.
- Leave an issue on the board without Status, Area, Test type, or Priority.
- Push, or change repository settings, without permission from a maintainer.

## Before you start an issue

Do these steps before you change a file:

1. Read the assignees of the issue. If another person is assigned, stop and ask.
2. Check that the issue is a ticket, not a spec, and that it has a `ready-for-*` label. An agent starts only `ready-for-agent` tickets. If `subIssues` is not 0, the issue is a spec. If a check fails, stop and ask.

   ```bash
   gh issue view <n> --json labels,subIssues --jq '{labels: [.labels[].name], subIssues: .subIssues.totalCount}'
   ```

3. Check for open blockers. If the command prints an issue, stop and ask.

   ```bash
   gh issue view <n> --json blockedBy --jq '.blockedBy.nodes[] | select(.state == "OPEN") | "#\(.number) \(.title)"'
   ```

4. Assign the issue to the GitHub account of the person you work for: `gh issue edit <n> --add-assignee @me`.
5. Move the card to In progress. If the ticket has a spec in Todo, move the card of the spec too. Use the commands in `docs/handbook/board.md`.
6. Create a branch from the latest `origin/main`: `git fetch origin && git switch --no-track -c <branch> origin/main`. If the command fails, stop and ask.
7. Use one branch for each ticket.

## Before a commit

`npm run check` must pass. Use Conventional Commits.

## Agent skills

### Issue tracker

GitHub Issues, through the `gh` CLI. Read `docs/agents/issue-tracker.md` before you create, change, or close an issue, or link a pull request to one.

### Triage labels

The five default label names. Read `docs/agents/triage-labels.md` before you add or remove a label.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the root. Read `docs/agents/domain.md` before you explore the code or name a concept.
