import { describe, expect, it } from "vitest";
import { createBranchSchema } from "./create-branch.schema.js";

describe("createBranchSchema", () => {
  it("accepts a trimmed branch name", () => {
    expect(createBranchSchema.parse({ name: "  Downtown  " })).toEqual({
      name: "Downtown",
    });
  });

  it("rejects an empty branch name", () => {
    const result = createBranchSchema.safeParse({ name: "   " });

    expect(result.success).toBe(false);
  });
});
