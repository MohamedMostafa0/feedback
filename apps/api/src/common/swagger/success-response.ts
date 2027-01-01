import type { ReferenceObject, SchemaObject } from "@nestjs/swagger";

export function successResponseSchema(
  data: SchemaObject | ReferenceObject,
): SchemaObject {
  return {
    type: "object",
    required: ["success", "data"],
    properties: {
      success: { type: "boolean", example: true },
      data,
    },
  };
}
