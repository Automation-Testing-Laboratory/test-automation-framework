import { z } from "zod";

import data from "./users.json" with { type: "json" };

// SauceDemo shows the valid credentials on its login page. They are not secrets.
export const loadUsers = () => {
  const credentials = z.strictObject({
    password: z.string().min(1),
    username: z.string().min(1),
  });
  return z
    .strictObject({
      lockedOut: credentials,
      standard: credentials,
      wrongPassword: credentials,
    })
    .parse(data);
};

export type Credentials = ReturnType<typeof loadUsers>["standard"];
