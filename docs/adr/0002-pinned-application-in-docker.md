# Test a pinned SauceDemo build in Docker, not the live site

The live site at saucedemo.com can change at any time, and a change there would fail our tests without a change in this repository. We build SauceDemo from a pinned source commit and serve it in Docker on each CI runner. When a test fails, the application version is already ruled out as the cause.

## Consequences

- We maintain our own Dockerfile. The upstream one uses Node 14 and has no start command, but the application needs Node 24.9.0 or later.
- We do not see changes in the live application until we move the pinned commit.
- The CI workflow will build the image once and share it with every test job.
