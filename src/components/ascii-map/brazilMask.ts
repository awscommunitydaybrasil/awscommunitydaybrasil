import type { RegionSlug } from "@/config/site";

import { BRAZIL_MASK, GENERATED_MARKER_ANCHOR } from "./brazilMask.generated";

/**
 * Máscara do Brasil gerada de limites reais dos estados (IBGE via geodata-br-states, MIT).
 * Para regenerar: node scripts/gen-brazil-ascii-map.mjs
 * N = Norte, E = Nordeste, C = Centro-Oeste, D = Sudeste, S = Sul, espaço = fora do país.
 */
export { BRAZIL_MASK };

export const MASK_COLS = BRAZIL_MASK[0].length;
export const MASK_ROWS = BRAZIL_MASK.length;

export const LETTER_TO_REGION: Record<string, RegionSlug> = {
  N: "norte",
  E: "nordeste",
  C: "centro-oeste",
  D: "sudeste",
  S: "sul",
};

/** Célula (linha, coluna) onde fica o marcador "Em breve" de cada região (calculada pelo gerador). */
export const MARKER_ANCHOR: Record<RegionSlug, { row: number; col: number }> = {
  norte: GENERATED_MARKER_ANCHOR.N,
  nordeste: GENERATED_MARKER_ANCHOR.E,
  "centro-oeste": GENERATED_MARKER_ANCHOR.C,
  sudeste: GENERATED_MARKER_ANCHOR.D,
  sul: GENERATED_MARKER_ANCHOR.S,
};
