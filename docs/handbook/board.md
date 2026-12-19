# Project board

One GitHub Project tracks the work in this repository: what is planned, who is on it, and what waits for review.

**Board: https://github.com/orgs/Automation-Testing-Laboratory/projects/1** (org project number `1`, id `PVT_kwDOFgOfO84BwaBp`). It is public and linked to this repository.

## Columns (field Status)

| Column | Means | Who moves it |
|---|---|---|
| Todo | Not started | whoever creates the issue |
| In progress | Someone is working on it | the person or agent that starts it |
| Review | A pull request is open | the author, when the pull request opens |
| Needs check | Merged, waiting for a real-world check (label `needs-verification`) | the author, when the label is applied |
| Done | Closed | built-in workflow (item closed) |

## Fields

- **Area** (single select): the part of the framework. `SUT`, `Framework`, `Scenarios`, `Network`, `Triage`, `CI`, `Docs`.
- **Layer** (single select): the kind of test, so each stack can be filtered on its own. `Web (Playwright)`, `Mobile`, `API (functional)`, `Performance`, or `Shared` for work that serves every layer (CI tooling, docs). Mobile, API, and performance get their own tools; the tool is chosen in an ADR when the layer starts.
- **Priority** (single select): `Must` blocks a later stage or the merge gate, `Should` is core coverage, `Could` is the rest.
- Built-in, not duplicated: **Assignees**, **Labels**, **Parent issue**, **Sub-issues progress**, **Linked pull requests**.

## Labels

| Label | Means |
|---|---|
| `needs-triage` | Drafted, not yet agreed. Confirm the scope, then replace with a `ready-for-*` label |
| `needs-info` | Waiting on the reporter |
| `ready-for-human` | Specified, a person does the work |
| `ready-for-agent` | Fully specified, an agent can do it without questions |
| `needs-verification` | Merged, waiting for a real-world check. Never together with `ready-for-agent` |

## Rules

- Issues only. Pull requests are not added; they show through **Linked pull requests** when the body says `Closes #<n>`.
- Every new issue is added to the board right after `gh issue create`, with Status, Area, Layer, and Priority set. No workflow sets Area, Layer, or Priority.
- Area and Layer are independent: `Scenarios: checkout` is Area `Scenarios` with Layer `Web (Playwright)`, and its mobile counterpart keeps Area `Scenarios` with Layer `Mobile`.
- A stage is one parent issue. Its work is in sub-issues, and the parent closes when they are all closed.
- **Issue titles:** `<Area>: <what changes>`, in English, for example `CI: smoke gate on pull requests`.
- Pull request numbers and issue numbers share one sequence: `#1` is a pull request, `#2` is an issue.

## Views

Views have no API. Set them in the UI and keep this table in step with them.

| View | Layout | Filter | Group / columns | Sort | For |
|---|---|---|---|---|---|
| **Board** | Board | `is:open` | columns by Status | Priority | What is where. Leftmost tab |
| **Roadmap** | Table | `is:open` | group by Area | Priority | Picking the next issue |
| **By layer** | Table | `is:open` | group by Layer | Priority | Progress per stack: web, mobile, API, performance |
| **All** | Table | none | none | Priority | Everything, closed items included until archived |
| **Audit** | Table | `is:open no:area` | none | — | Must stay empty: an issue added without Area |
| **Audit layer** | Table | `is:open no:layer` | none | — | Must stay empty: an issue added without Layer (filters cannot OR, so it is a second view) |

## Commands

Field ids are stable unless an option is deleted. Re-read them with `gh project field-list 1 --owner Automation-Testing-Laboratory --format json`.

| Field | Field id | Options (id) |
|---|---|---|
| Status | `PVTSSF_lADOFgOfO84BwaBpzhuWd2I` | Todo `8adb582f` · In progress `ac76f8c1` · Review `4aa8ce22` · Needs check `5801ce86` · Done `620ed3d1` |
| Area | `PVTSSF_lADOFgOfO84BwaBpzhuWd5Y` | SUT `f419e1a6` · Framework `aef6c2ad` · Scenarios `46aed8e6` · Network `c3548c11` · Triage `113ea8fd` · CI `a61d1594` · Docs `2de2dce7` |
| Layer | `PVTSSF_lADOFgOfO84BwaBpzhuWg5w` | Web (Playwright) `2addcd28` · Mobile `37348dfa` · API (functional) `c24d4e9f` · Performance `42c8e446` · Shared `02d21938` |
| Priority | `PVTSSF_lADOFgOfO84BwaBpzhuWd5g` | Must `d498282c` · Should `bf2c6d3e` · Could `f4480a8c` |

Add a new issue to the board:

```bash
P=PVT_kwDOFgOfO84BwaBp
item=$(gh project item-add 1 --owner Automation-Testing-Laboratory \
  --url https://github.com/Automation-Testing-Laboratory/test-automation-framework/issues/<n> \
  --format json --jq .id)
gh project item-edit --project-id $P --id "$item" --field-id PVTSSF_lADOFgOfO84BwaBpzhuWd2I --single-select-option-id 8adb582f        # Status: Todo
gh project item-edit --project-id $P --id "$item" --field-id PVTSSF_lADOFgOfO84BwaBpzhuWd5Y --single-select-option-id <area-id>
gh project item-edit --project-id $P --id "$item" --field-id PVTSSF_lADOFgOfO84BwaBpzhuWg5w --single-select-option-id <layer-id>
gh project item-edit --project-id $P --id "$item" --field-id PVTSSF_lADOFgOfO84BwaBpzhuWd5g --single-select-option-id <priority-id>
```

`gh project item-add` on an issue already on the board returns its existing item id, so the same first line finds the item to move a card.

Make an issue a sub-issue of a stage:

```bash
R=Automation-Testing-Laboratory/test-automation-framework
gh api -X POST repos/$R/issues/<parent>/sub_issues -F sub_issue_id=$(gh api repos/$R/issues/<child> --jq .id)
```

Add an option to Area, Layer, or Priority: `updateProjectV2Field` replaces the whole option list, so send every existing option with its exact name plus the new one, then update the table above in the same pull request. A renamed option gets a new id, and items holding a removed option lose their value.

Sweep for open issues missing from the board:

```bash
on_board=$(gh project item-list 1 --owner Automation-Testing-Laboratory --limit 1000 --format json --jq '.items[].content.url')
gh issue list -R Automation-Testing-Laboratory/test-automation-framework --state open --limit 500 --json url --jq '.[].url' \
  | grep -vxF -f <(echo "$on_board")
```

## Owner settings (UI only)

Built-in workflows have no API. Set once at the board → ⋯ → Workflows:

1. **Item added to project**: on, set Status = Todo.
2. **Item reopened**: on, set Status = Todo.
3. **Item closed**: on, set Status = Done.
4. **Auto-add sub-issues to project**: leave on (default).
5. **Auto-add to project**: on, this repository, filter `is:issue is:open`. Area, Layer, and Priority still need setting by hand.
6. **Auto-archive items**: on, filter `is:issue is:closed updated:<@today-30d`.
7. Views: as listed in [Views](#views).
