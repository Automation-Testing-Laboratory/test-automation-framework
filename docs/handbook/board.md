# Project board

One GitHub Project tracks the work in this repository: what is planned, who is on it, and what waits for review.

**Board: https://github.com/orgs/Automation-Testing-Laboratory/projects/1** (org project number `1`). It is public and linked to this repository.

## Columns (field Status)

| Column      | Means                                                                                 | Who moves it                                                                            |
| ----------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Todo        | Not started                                                                           | whoever creates the issue                                                               |
| In progress | Someone is working on it                                                              | the person or agent that starts it                                                      |
| Review      | A pull request is open                                                                | built-in workflow (pull request linked with `Closes #<n>`); the author, for `Refs #<n>` |
| Needs check | Merged, issue still open, waiting for a real-world check (label `needs-verification`) | the author, when the pull request merges                                                |
| Done        | Closed                                                                                | built-in workflow (item closed)                                                         |

## Fields

- **Area** (single select): the part of the framework. `SUT`, `Framework`, `Scenarios`, `Network`, `Triage`, `CI`, `Docs`.
- **Test type** (single select): the kind of test, so each stack can be filtered on its own. `Web (Playwright)`, `Mobile`, `API (functional)`, `Performance`, or `Shared` for work that serves every test type (CI tooling, docs). Mobile, API, and performance get their own tools; the tool is chosen in an ADR when that work starts. The options stay on the board before their work starts, so the plan is visible. Not called Layer, because layer means the code layers (`steps`, `flows`, `pages`).
- **Priority** (single select): `Must` blocks a later spec or the merge gate, `Should` is core coverage, `Could` is the rest.
- Built-in, not duplicated: **Assignees**, **Labels**, **Parent issue**, **Sub-issues progress**, **Linked pull requests**.

## Labels

| Label                | Means                                                                               |
| -------------------- | ----------------------------------------------------------------------------------- |
| `needs-triage`       | Drafted, not yet agreed. Confirm the scope, then replace with a `ready-for-*` label |
| `needs-info`         | Waiting on the reporter                                                             |
| `ready-for-human`    | Specified, a person does the work                                                   |
| `ready-for-agent`    | Fully specified, an agent can do it without questions                               |
| `needs-verification` | Merged, waiting for a real-world check. Never together with `ready-for-agent`       |
| `wontfix`            | Will not be done. Close the issue as not planned                                    |

If you change a meaning here, change it in [triage-labels.md](../agents/triage-labels.md) too.

## Rules

- Issues only. Pull requests are not added; they show through **Linked pull requests** when the body says `Closes #<n>`.
- If an issue needs a check after the merge, write `Refs #<n>` in the pull request, not `Closes #<n>`. `Closes` closes the issue on merge, the built-in workflow moves it to Done, and the `is:open` views hide it. Close the issue by hand after the check passes. `Refs` does not link the pull request, so move the card to Review by hand.
- Add `Closes #<n>` when the pull request is ready for review, not while it is a draft: linking it moves the card to Review.
- Every new issue is added to the board right after `gh issue create`, with Status, Area, Test type, and Priority set. No workflow sets Area, Test type, or Priority.
- Area and Test type are independent: `Scenarios: checkout` is Area `Scenarios` with Test type `Web (Playwright)`, and its mobile counterpart keeps Area `Scenarios` with Test type `Mobile`.
- A spec is one parent issue. Its work is in tickets, which are its sub-issues. The spec closes when its tickets are closed and its criteria are checked.
- The card of a spec moves to In progress when work on its first ticket starts. The person or agent that starts the ticket moves both cards.
- **Issue titles:** `<Area>: <what changes>`, in English, for example `CI: smoke gate on pull requests`.
- Pull request numbers and issue numbers share one sequence: `#1` is a pull request, `#2` is an issue.

## Views

Create a view in the UI or with the [REST API](https://docs.github.com/en/rest/projects/views). Keep this table in step with the board.

| View                | Layout | Filter                 | Group / columns    | Sort     | For                                                                                           |
| ------------------- | ------ | ---------------------- | ------------------ | -------- | --------------------------------------------------------------------------------------------- |
| **Board**           | Board  | `is:open`              | columns by Status  | Priority | What is where. Leftmost tab                                                                   |
| **Roadmap**         | Table  | `is:open`              | group by Area      | Priority | Picking the next issue                                                                        |
| **By test type**    | Table  | `is:open`              | group by Test type | Priority | Progress per stack: web, mobile, API, performance                                             |
| **All**             | Table  | none                   | none               | Priority | Everything, closed items included until archived                                              |
| **Audit**           | Table  | `is:open no:area`      | none               | —        | Must stay empty: an issue added without Area                                                  |
| **Audit test type** | Table  | `is:open no:test-type` | none               | —        | Must stay empty: an issue added without Test type (filters cannot OR, so it is a second view) |

## Commands

These commands need `gh` 2.97.0 or later and the `project` scope: `gh auth refresh -s project`.

Add a new issue to the board and set its fields by name:

```bash
card=(1 --owner Automation-Testing-Laboratory \
  --url "https://github.com/Automation-Testing-Laboratory/test-automation-framework/issues/<n>")
gh project item-add "${card[@]}"
gh project item-edit "${card[@]}" --field Status --value Todo
gh project item-edit "${card[@]}" --field Area --value "<area>"
gh project item-edit "${card[@]}" --field "Test type" --value "<test type>"
gh project item-edit "${card[@]}" --field Priority --value "<priority>"
```

To move a card, set `card` and run the `Status` line with the new column name.

Make a ticket a sub-issue of a spec:

```bash
gh issue edit <child> --parent <parent>
```

Add or rename an option of Area, Test type, or Priority in the board settings, then update [Fields](#fields) in a pull request. If you use `updateProjectV2Field` instead, send every existing option with its `id`. An option sent without its `id` is replaced, and the items that hold it lose their value.

Sweep for open issues missing from the board:

```bash
on_board=$(gh project item-list 1 --owner Automation-Testing-Laboratory --limit 1000 --format json --jq '.items[].content.url')
gh issue list -R Automation-Testing-Laboratory/test-automation-framework --state open --limit 500 --json url --jq '.[].url' \
  | grep -vxF -f <(echo "$on_board")
```

## Owner settings

Built-in workflows cannot be configured through the API. Set once at the board → ⋯ → Workflows:

1. **Item added to project**: on, set Status = Todo.
2. **Item reopened**: on, set Status = Todo.
3. **Item closed**: on, set Status = Done.
4. **Pull request linked to issue**: on, set Status = Review.
5. **Auto-add sub-issues to project**: leave on (default).
6. **Auto-add to project**: on, this repository, filter `is:issue is:open`. Area, Test type, and Priority still need setting by hand.
7. **Auto-archive items**: on, filter `is:issue is:closed updated:<@today-30d`.
8. Views: as listed in [Views](#views).

Temporary line to check the code owner rule of #61.
