import { nameSchema } from "@repo/validation";
import { z } from "zod";

export const createBranchSchema = z.object({
  name: nameSchema.meta({ example: "Downtown" }),
});

export type CreateBranchInput = z.infer<typeof createBranchSchema>;
