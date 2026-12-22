import { randomUUID } from "node:crypto";
import { readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import {
  After,
  AfterAll,
  AfterStep,
  BeforeAll,
  BeforeStep,
  setDefaultTimeout,
  Status,
} from "@cucumber/cucumber";
import { chromium, firefox, selectors, webkit } from "@playwright/test";
import { config } from "./config.ts";
import type { ITestStepHookParameter } from "@cucumber/cucumber";
import type { Browser } from "@playwright/test";

import type { E2eWorld } from "./world.ts";

// Playwright must time out before Cucumber, so that errors name the locator.
const stepTimeoutMs = 60_000;
const actionTimeoutMs = 10_000;

// Hosts that the pinned SauceDemo build calls. Check them when the pin moves.
const knownHosts = new Set([
  "events.backtrace.io",
  "fonts.googleapis.com",
  "submit.backtrace.io",
]);

const { host: appHost } = new URL(config.baseUrl);
let browser: Browser | undefined;

const failOnUnlistedHosts = (world: E2eWorld) => {
  if (world.unlistedHosts.size === 0) {
    return;
  }
  const hosts = [...world.unlistedHosts].join(", ");
  throw new Error(`The application called an unlisted host: ${hosts}`);
};

const attachEvidence = async ({ attach, context }: E2eWorld) => {
  if (!context) {
    return;
  }
  const [page] = context.pages();
  if (page) {
    attach(await page.screenshot(), {
      fileName: "screenshot.png",
      mediaType: "image/png",
    });
  }
  const tracePath = path.join(tmpdir(), `trace-${randomUUID()}.zip`);
  await context.tracing.stop({ path: tracePath });
  attach(await readFile(tracePath), {
    fileName: "trace.zip",
    mediaType: "application/vnd.allure.playwright-trace",
  });
  await rm(tracePath);
};

setDefaultTimeout(stepTimeoutMs);

BeforeAll(async () => {
  selectors.setTestIdAttribute("data-test");
  browser = await { chromium, firefox, webkit }[config.browser].launch({
    headless: config.headless,
  });
});

// Opens the context on the first step. Allure shows a failed Before hook as skipped.
BeforeStep(async function (this: E2eWorld) {
  if (this.context) {
    return;
  }
  if (!browser) {
    throw new Error("The browser did not start");
  }
  const context = await browser.newContext({
    baseURL: config.baseUrl,
    // Requests from a service worker would bypass the route below.
    serviceWorkers: "block",
  });
  // Set it now, so that the After hook closes the context if a later line fails.
  this.context = context;
  context.setDefaultTimeout(actionTimeoutMs);
  await context.route(
    ({ host }) => host !== appHost,
    async (route) => {
      const { host } = new URL(route.request().url());
      this[knownHosts.has(host) ? "knownHosts" : "unlistedHosts"].add(host);
      await route.abort();
    }
  );
  await context.tracing.start({ screenshots: true, snapshots: true });
  await this.start(context);
});

// Allure ignores failed After hooks, but a failed AfterStep fails the step.
AfterStep(async function (
  this: E2eWorld,
  // Cucumber gives no result when the BeforeStep hook fails.
  { result }: Partial<ITestStepHookParameter>
) {
  if (result?.status === Status.FAILED || this.unlistedHosts.size > 0) {
    await attachEvidence(this);
  }
  failOnUnlistedHosts(this);
});

After(
  { name: "Close the browser context" },
  async function (this: E2eWorld, { result }) {
    if (this.knownHosts.size > 0) {
      this.attach([...this.knownHosts].join("\n"), {
        fileName: "blocked-hosts.txt",
        mediaType: "text/plain",
      });
    }
    // The BeforeStep hook can fail before a context exists. Do not add a second error.
    await this.context?.close();
    // Catches a request that the application sent after the last step.
    if (result?.status === Status.PASSED) {
      failOnUnlistedHosts(this);
    }
  }
);

AfterAll(async () => {
  await browser?.close();
});
