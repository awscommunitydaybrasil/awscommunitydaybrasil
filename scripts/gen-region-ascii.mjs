// Gera src/components/brand/regionAscii.generated.ts com o nome de cada região em ASCII art.
// Requer o `figlet` instalado (brew install figlet). Fonte: banner3 (Merlin Greywolf, distribuída com o figlet).
// Uso: node scripts/gen-region-ascii.mjs
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

// Cada região é uma lista de blocos (linhas de texto). "Centro-Oeste" quebra em duas linhas para caber em telas pequenas.
const NAMES = {
  Norte: ["NORTE"],
  Nordeste: ["NORDESTE"],
  "Centro-Oeste": ["CENTRO-", "OESTE"],
  Sudeste: ["SUDESTE"],
  Sul: ["SUL"],
};

const render = (text, font = "banner3") => {
  const lines = execFileSync("figlet", ["-f", font, "-w", "400", text], { encoding: "utf8" })
    .split("\n")
    .map((l) => l.replace(/\s+$/, ""));
  while (lines.length && !lines[lines.length - 1]) lines.pop();
  const width = Math.max(...lines.map((l) => l.length));
  return lines.map((l) => l.padEnd(width, " "));
};

const build = (font) => Object.fromEntries(Object.entries(NAMES).map(([name, parts]) => [name, parts.map((p) => render(p, font))]));
const body = `// GERADO por scripts/gen-region-ascii.mjs. Não editar à mão.
// REGION_ASCII: figlet "banner3" (Merlin Greywolf), telas largas. REGION_ASCII_COMPACT: figlet "small", celulares (4 linhas, legível em corpo maior).
export const REGION_ASCII: Record<string, string[][]> = ${JSON.stringify(build("banner3"), null, 2)};

export const REGION_ASCII_COMPACT: Record<string, string[][]> = ${JSON.stringify(build("small"), null, 2)};
`;
writeFileSync("src/components/brand/regionAscii.generated.ts", body);
console.log("ok");
