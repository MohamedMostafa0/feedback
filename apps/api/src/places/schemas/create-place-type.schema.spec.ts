import { describe, expect, it } from "vitest";
import { createPlaceTypeSchema } from "./create-place-type.schema.js";

describe("createPlaceTypeSchema", () => {
  it("accepts a trimmed place type name", () => {
    expect(createPlaceTypeSchema.parse({ name: "  Court  " })).toEqual({
      name: "Court",
    });
  });

  it("rejects an empty place type name", () => {
    expect(createPlaceTypeSchema.safeParse({ name: "   " }).success).toBe(
      false,
    );
  });
});
