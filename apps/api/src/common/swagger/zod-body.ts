import type { SchemaObject } from "@nestjs/swagger";
import { z } from "zod";

export function zodBody(schema: z.ZodType) {
  return { schema: z.toJSONSchema(schema) as SchemaObject };
}
