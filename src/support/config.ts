import { z } from "zod";

export const browserNames = ["chromium", "firefox", "webkit"] as const;

const schema = z.object({
  baseUrl: z
    .string({ error: "BASE_URL is required" })
    .min(1, "BASE_URL is required")
    .pipe(z.url({ error: "BASE_URL must be a URL", protocol: /^https?$/u })),
  browser: z.enum(browserNames, {
    error: "BROWSER must be chromium, firefox, or webkit",
  }),
  headless: z.enum(["true", "false"], {
    error: "HEADLESS must be true or false",
  }),
});

const result = schema.safeParse({
  baseUrl: process.env.BASE_URL,
  browser: process.env.BROWSER,
  headless: process.env.HEADLESS,
});

if (!result.success) {
  const problems = result.error.issues.map(({ message }) => `- ${message}`);
  throw new Error(`Invalid environment:\n${problems.join("\n")}`);
}

export const config = {
  ...result.data,
  headless: result.data.headless === "true",
};
