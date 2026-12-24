# Issue flow

How work goes from an idea to a merged pull request. A **spec** is a parent issue. Its sub-issues are **tickets**. Both terms are in [GLOSSARY.md](../../GLOSSARY.md). Some `ready-for-human` tickets, such as a settings change, need no pull request.

| Step                 | Skill              | Result                                                               |
| -------------------- | ------------------ | -------------------------------------------------------------------- |
| 1. Sharpen the idea  | `/grill-with-docs` | Clear decisions. New terms are in `GLOSSARY.md`, decisions in an ADR |
| 2. Publish the spec  | `/to-spec`         | One spec                                                             |
| 3. Split the spec    | `/to-tickets`      | Tickets with acceptance criteria and blockers                        |
| 4. Implement tickets | `/implement`       | One branch and one pull request for each ticket                      |

The result of each step is required. The skills are the recommended way to get it. They come from the `mattpocock-skills` plugin, and only a person can start them. Without the skill, follow the rules in this document.

Small work can skip steps 1 and 2. If it fits in one pull request, publish one ticket without a spec.

## Publish tickets

1. Show the ticket breakdown to a person: the title, the blockers, and the result of each ticket.
2. Wait until the person approves the breakdown. An agent never approves its own breakdown.
3. Publish the tickets. The steps are in [issue-tracker.md](../agents/issue-tracker.md#publish-an-issue).

## Implement a ticket

Implement one ticket at a time. Start a ticket, not its spec.

A ticket is ready when it has a `ready-for-agent` or `ready-for-human` label and no open blocker. An agent starts only `ready-for-agent` tickets. A blocker of the spec does not block its tickets.

Before you change a file, do the steps in [AGENTS.md](../../AGENTS.md#before-you-start-an-issue).

## Check the acceptance criteria

The person or agent that implements the ticket checks the criteria and ticks them in the issue.

1. Check each criterion before you mark the pull request as ready for review. If there is no pull request, check it before you close the issue. Tick it only if you saw it pass.
2. If a criterion can be checked only after the merge, leave it open and use `Refs #<n>`. The [board rules](board.md#rules) describe this case.
3. After the merge, check the remaining criteria and tick them. Then close the issue.

The reviewer confirms the ticked criteria before approval.

Whoever finishes the last ticket checks the criteria of the spec in the same way, then closes the spec.
