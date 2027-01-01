import { z } from "zod";

export const createBranchSchema = z.object({
  name: z.string().trim().min(1).max(120).meta({ example: "Downtown" }),
});

export type CreateBranchInput = z.infer<typeof createBranchSchema>;
