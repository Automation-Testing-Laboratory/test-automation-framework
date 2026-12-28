import { z } from "zod";

import data from "./checkout.json" with { type: "json" };

export const loadCheckoutInformation = () =>
  z
    .strictObject({
      firstName: z.string().min(1),
      lastName: z.string().min(1),
      postalCode: z.string().min(1),
    })
    .parse(data);

export type CheckoutInformation = ReturnType<typeof loadCheckoutInformation>;
