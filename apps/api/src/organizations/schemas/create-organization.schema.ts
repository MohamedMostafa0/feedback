import { nameSchema } from "@repo/validation";
import { z } from "zod";

export const createOrganizationSchema = z.object({
  name: nameSchema.meta({ example: "Three Seven" }),
  portalSlug: z
    .string()
    .trim()
    .min(1)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .meta({ example: "three-seven" }),
});

export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;
