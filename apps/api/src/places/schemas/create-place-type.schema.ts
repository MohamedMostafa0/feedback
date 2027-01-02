import { nameSchema } from "@repo/validation";
import { z } from "zod";

export const createPlaceTypeSchema = z.object({
  name: nameSchema.meta({ example: "Court" }),
});

export type CreatePlaceTypeInput = z.infer<typeof createPlaceTypeSchema>;
