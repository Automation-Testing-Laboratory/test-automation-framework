# Triage labels

The skills use five triage roles. Each role has a label with the same name. The meanings come from [board.md](../handbook/board.md#labels), which wins if this file differs.

| Role and label    | Meaning in this repository                                                          |
| ----------------- | ----------------------------------------------------------------------------------- |
| `needs-triage`    | Drafted, not yet agreed. Confirm the scope, then replace with a `ready-for-*` label |
| `needs-info`      | Waiting on the reporter                                                             |
| `ready-for-agent` | Fully specified, an agent can do it without questions                               |
| `ready-for-human` | Specified, a person does the work                                                   |
| `wontfix`         | Will not be done. Close the issue as not planned                                    |

An open issue has at most one of these labels at a time.

`needs-verification` is a board label, not a triage role. It means the work is merged and waits for a real-world check. When you add it, remove `ready-for-agent`.
