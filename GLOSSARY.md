# Test Automation Framework

The language used to describe what this repository tests, how scenarios are grouped, how failures are sorted, and how work is planned.

## Language

### Scenario selection

**Scenario**:
One business behaviour with one stable scenario ID. A Scenario Outline is one scenario, however many example rows it has.
_Avoid_: Test case, test

**Scenario ID**:
The permanent identifier of a scenario, such as `AUTH-001`. It does not change when the title changes.
_Avoid_: Test number, case ID

**Suite tag**:
The single tag that states why a scenario exists: `@smoke`, `@negative`, or `@regression`.
_Avoid_: Category, test type

**Feature tag**:
The single tag that names the business area of a scenario: `@auth`, `@inventory`, `@cart`, or `@checkout`.
_Avoid_: Module tag, component tag

**Regression**:
The scenarios that carry the `@regression` suite tag. It never means every scenario.
_Avoid_: Using it for a full run

**Full run**:
An execution of every scenario, whatever its suite tag.
_Avoid_: Regression run, full regression

### Failure triage

**Failure category**:
The first hint about where to look when a scenario fails. It is not a final diagnosis.
_Avoid_: Root cause, verdict

**Environment failure**:
A failure because the application under test is not reachable, or because it called an unlisted host.
_Avoid_: Infra issue

**Locator/timing failure**:
A failure because an element was not found in time, including an assertion on an element that does not exist.
_Avoid_: Flaky test, broken test

**Product defect**:
A failure because the element exists but its value or state is wrong.
_Avoid_: Assertion error

### Network

**Known host**:
An external host that the application under test is expected to call. The request is blocked and recorded.
_Avoid_: Allowed host, whitelisted host

**Unlisted host**:
Any other external host. A request to it fails the scenario.
_Avoid_: Unknown domain

### Work planning

**Spec**:
A parent issue that describes a problem and its solution. Its work is in tickets.
_Avoid_: Stage, epic

**Ticket**:
An issue that one person or agent can finish, usually in one pull request. A ticket can exist without a spec.
_Avoid_: Task, story
