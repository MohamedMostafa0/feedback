import { describe, expect, it } from "vitest";
import { nameSchema } from "./name.js";

describe("nameSchema", () => {
  it("trims a valid name", () => {
    expect(nameSchema.parse("  Downtown  ")).toBe("Downtown");
  });

  it("rejects an empty name", () => {
    expect(nameSchema.safeParse("   ").success).toBe(false);
  });
});
