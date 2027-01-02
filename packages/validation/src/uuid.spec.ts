import { describe, expect, it } from "vitest";
import { isUuid, uuidSchema } from "./uuid.js";

describe("uuidSchema", () => {
  it("accepts a UUID", () => {
    expect(uuidSchema.parse("11111111-1111-4111-8111-111111111111")).toBe(
      "11111111-1111-4111-8111-111111111111",
    );
    expect(isUuid("11111111-1111-4111-8111-111111111111")).toBe(true);
  });

  it("rejects a non-UUID value", () => {
    expect(uuidSchema.safeParse("123").success).toBe(false);
    expect(isUuid("123")).toBe(false);
  });
});
