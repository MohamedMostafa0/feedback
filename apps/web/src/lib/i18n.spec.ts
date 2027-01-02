import { describe, expect, it } from "vitest";
import { getDictionary } from "./i18n";

describe("getDictionary", () => {
  it("returns Arabic and English page titles", () => {
    expect(getDictionary("ar").pages.overview.title).toBeTruthy();
    expect(getDictionary("en").pages.overview.title).toBe("Overview");
  });
});
