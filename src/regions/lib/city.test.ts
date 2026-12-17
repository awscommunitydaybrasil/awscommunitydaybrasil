import { describe, expect, it } from "vitest";
import { CITY_PLACEHOLDER, cityLabel, editionLine } from "./city";

describe("cityLabel", () => {
  it("usa o placeholder quando a cidade está vazia", () => {
    expect(cityLabel("")).toBe(CITY_PLACEHOLDER);
    expect(cityLabel("   ")).toBe(CITY_PLACEHOLDER);
    expect(cityLabel(undefined)).toBe("[cidade]");
    expect(editionLine("")).toBe("Edição [cidade]");
  });

  it("usa a cidade quando preenchida", () => {
    expect(editionLine("Curitiba")).toBe("Edição Curitiba");
  });
});
