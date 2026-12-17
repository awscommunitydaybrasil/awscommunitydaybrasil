import { describe, expect, it } from "vitest";
import { ARCHIVE_2026, CURRENT_EDITION, PREVIOUS_EDITIONS, REGIONS, archivedRegionPath, regionPath } from "./site";

describe("site config", () => {
  it("has five regions with unique slugs and glyphs", () => {
    expect(REGIONS).toHaveLength(5);
    expect(new Set(REGIONS.map((r) => r.slug)).size).toBe(5);
    expect(new Set(REGIONS.map((r) => r.glyph)).size).toBe(5);
  });

  it("builds region paths ending with a slash", () => {
    for (const { slug } of REGIONS) {
      expect(regionPath(slug)).toBe(`${CURRENT_EDITION.base}/${slug}/`);
      expect(archivedRegionPath(2026, slug)).toBe(`${ARCHIVE_2026.base}/${slug}/`);
      expect(regionPath(slug).endsWith("/")).toBe(true);
    }
  });

  it("lists 2026 first and then 2025 to 2020", () => {
    expect(PREVIOUS_EDITIONS[0].link).toBe("/2026/");
    expect(PREVIOUS_EDITIONS[0].internal).toBe(true);
    expect(PREVIOUS_EDITIONS).toHaveLength(7);
  });
});
