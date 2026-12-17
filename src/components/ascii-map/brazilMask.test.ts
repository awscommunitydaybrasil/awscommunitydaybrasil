import { describe, expect, it } from "vitest";
import { REGIONS } from "@/config/site";
import { BRAZIL_MASK, LETTER_TO_REGION, MARKER_ANCHOR, MASK_COLS } from "./brazilMask";

describe("brazilMask", () => {
  it("tem todas as linhas com a mesma largura", () => {
    BRAZIL_MASK.forEach((row) => expect(row.length).toBe(MASK_COLS));
  });

  it("usa apenas letras de regiões ou espaço", () => {
    const allowed = new Set([" ", ...Object.keys(LETTER_TO_REGION)]);
    BRAZIL_MASK.join("").split("").forEach((ch) => expect(allowed.has(ch)).toBe(true));
  });

  it("contém as cinco regiões", () => {
    const text = BRAZIL_MASK.join("");
    Object.keys(LETTER_TO_REGION).forEach((letter) => expect(text).toContain(letter));
    expect(Object.keys(LETTER_TO_REGION)).toHaveLength(5);
  });

  it("posiciona o marcador de cada região dentro da própria região", () => {
    REGIONS.forEach(({ slug }) => {
      const { row, col } = MARKER_ANCHOR[slug];
      expect(LETTER_TO_REGION[BRAZIL_MASK[row][col]]).toBe(slug);
    });
  });
});

describe("brazilMask geográfica", () => {
  it("tem proporção próxima à do Brasil (altura física ≈ largura física)", () => {
    const ratio = (MASK_COLS * 0.6) / BRAZIL_MASK.length;
    expect(ratio).toBeGreaterThan(0.9);
    expect(ratio).toBeLessThan(1.15);
  });
});
