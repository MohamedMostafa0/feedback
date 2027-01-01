import { describe, expect, it } from "vitest";
import { createOrganizationSchema } from "./create-organization.schema.js";

describe("createOrganizationSchema", () => {
  it("accepts a trimmed name and slug", () => {
    expect(
      createOrganizationSchema.parse({
        name: "  Three Seven  ",
        portalSlug: "three-seven",
      }),
    ).toEqual({
      name: "Three Seven",
      portalSlug: "three-seven",
    });
  });

  it("rejects an invalid portal slug", () => {
    const result = createOrganizationSchema.safeParse({
      name: "Three Seven",
      portalSlug: "Three Seven",
    });

    expect(result.success).toBe(false);
  });
});
