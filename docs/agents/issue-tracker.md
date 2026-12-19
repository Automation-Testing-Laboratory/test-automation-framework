# Issue tracker: GitHub

Issues and specs live as GitHub Issues in this repository. Use the `gh` CLI. The project board shows their progress. Its columns, fields, and commands are in [board.md](../handbook/board.md), which wins if this file differs.

## Publish an issue

When a skill says "publish to the issue tracker", do both steps:

1. Create the issue. Write the title as `<Area>: <what changes>`, in English.

   ```bash
   gh issue create --title "CI: smoke gate on pull requests" --label "<label>" --body-file <file>
   ```

   - Add `--parent <n>` if the issue belongs to a parent issue.
   - Add `--blocked-by <n>,<n>` if other issues must close first. Create those issues first.

2. Add the issue to the board and set Status, Area, Test type, and Priority. Use the commands in [board.md](../handbook/board.md#commands). The board also adds new issues automatically. Run `item-add` anyway, so the fields can be set right away.

The issue is published when all four fields have a value. If `gh` reports a missing `project` scope, stop and ask a person to run `gh auth refresh -s project`.

## Read and change an issue

- **Fetch the relevant ticket:** `gh issue view <n> --json number,title,body,labels,comments,parent,blockedBy`
- **List:** `gh issue list --state open --label "<label>" --json number,title,labels`
- **Comment:** `gh issue comment <n> --body-file <file>`
- **Change labels:** `gh issue edit <n> --add-label "<label>" --remove-label "<label>"`
- **Add a parent or a blocker later:** `gh issue edit <n> --parent <n>` or `--add-blocked-by <n>`
- **Close as `wontfix`:** replace the current triage label, then close the issue:

  ```bash
  gh issue edit <n> --add-label wontfix --remove-label "<current label>"
  gh issue close <n> --reason "not planned" --comment "<why>"
  ```

## Link a pull request

- `Closes #<n>`: the merge finishes the issue. Add it when the pull request is ready for review, because the link moves the card to Review.
- `Refs #<n>`: the issue needs a check after the merge. Move the card by hand, and close the issue after the check passes.

Issues and pull requests share one number sequence. If `gh issue view <n>` returns a pull request, use `gh pr view <n>`.

## Pull requests as a triage surface

**PRs as a request surface: no.** `/triage` reads this flag. Only issues are triaged.
