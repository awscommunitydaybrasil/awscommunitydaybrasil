#!/usr/bin/env node
/**
 * Gera src/components/ascii-map/brazilMask.generated.ts a partir de limites reais dos estados.
 *
 * Fonte: https://github.com/giuliano-macedo/geodata-br-states (licença MIT), GeoJSON derivado
 * das malhas do IBGE. Agrupamento estado -> região conforme IBGE.
 *
 * Uso: node scripts/gen-brazil-ascii-map.mjs [caminho-local-do-geojson]
 *  - sem argumento baixa o GeoJSON (~5,6 MB) e guarda em /tmp/br_states.json.
 *  - COLS=84 node scripts/gen-brazil-ascii-map.mjs  altera a largura (altura é calculada).
 *
 * Proporção: célula monoespaçada tem largura ≈ 0,6 × altura (line-height 1). Equirretangular
 * com lon -74..-34 (40°) e lat 5.3..-33.8 (39,1°); a 15°S 1° de lon ≈ 0,97° de lat, logo
 * ROWS = COLS * 0,6 * (39,1 / (40 * 0,966)) ≈ COLS * 0,607.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const URL_SRC = "https://raw.githubusercontent.com/giuliano-macedo/geodata-br-states/main/geojson/br_states.json";
const CACHE = "/tmp/br_states.json";
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), "../src/components/ascii-map/brazilMask.generated.ts");

const REGION_OF = {};
const GROUPS = {
  N: ["AC", "AP", "AM", "PA", "RO", "RR", "TO"],
  E: ["AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE"],
  C: ["DF", "GO", "MT", "MS"],
  D: ["ES", "MG", "RJ", "SP"],
  S: ["PR", "RS", "SC"],
};
for (const [l, ufs] of Object.entries(GROUPS)) ufs.forEach((u) => (REGION_OF[u] = l));

const COLS = Number(process.env.COLS ?? 84);
const LON0 = -74.05, LON1 = -33.7, LAT0 = 5.35, LAT1 = -33.8;
const ROWS = Math.round(COLS * 0.6 * ((LAT0 - LAT1) / ((LON1 - LON0) * Math.cos((15 * Math.PI) / 180))) * -1 * -1);
const SS = 4; // subamostragem por célula

let path = process.argv[2];
if (!path) {
  if (!existsSync(CACHE)) {
    const res = await fetch(URL_SRC);
    if (!res.ok) throw new Error(`download falhou: ${res.status}`);
    writeFileSync(CACHE, Buffer.from(await res.arrayBuffer()));
  }
  path = CACHE;
}
const gj = JSON.parse(readFileSync(path, "utf8"));

const inRing = (x, y, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const states = gj.features.map((f) => {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  let minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
  polys.forEach((p) => p[0].forEach(([x, y]) => { minx = Math.min(minx, x); maxx = Math.max(maxx, x); miny = Math.min(miny, y); maxy = Math.max(maxy, y); }));
  return { uf: f.id, polys, minx, maxx, miny, maxy };
});
const stateAt = (x, y) => {
  for (const s of states) {
    if (x < s.minx || x > s.maxx || y < s.miny || y > s.maxy) continue;
    for (const p of s.polys) if (inRing(x, y, p[0]) && !p.slice(1).some((h) => inRing(x, y, h))) return s.uf;
  }
  return null;
};

const rows = [];
for (let r = 0; r < ROWS; r++) {
  let line = "";
  for (let c = 0; c < COLS; c++) {
    const votes = {};
    let hit = 0;
    for (let a = 0; a < SS; a++) for (let b = 0; b < SS; b++) {
      const x = LON0 + ((c + (b + 0.5) / SS) / COLS) * (LON1 - LON0);
      const y = LAT0 + ((r + (a + 0.5) / SS) / ROWS) * (LAT1 - LAT0);
      const uf = stateAt(x, y);
      if (uf) { hit++; const l = REGION_OF[uf]; votes[l] = (votes[l] ?? 0) + 1; }
    }
    if (hit / (SS * SS) < 0.4) { line += " "; continue; }
    line += Object.entries(votes).sort((p, q) => q[1] - p[1])[0][0];
  }
  rows.push(line);
}

// Marcadores: célula mais interna (distância ao fundo/outra região) de cada região,
// com leve preferência por ficar perto do centróide, evitando sobreposição entre marcadores.
const get = (r, c) => rows[r]?.[c] ?? " ";
const depth = (r, c, l) => {
  for (let d = 0; d < 30; d++)
    for (let dr = -d; dr <= d; dr++) for (let dc = -d; dc <= d; dc++)
      if (Math.max(Math.abs(dr), Math.abs(dc)) === d && get(r + dr, c + dc * 1) !== l) return d;
  return 30;
};
const anchors = {};
const MW = 10, MH = 2; // marcador ≈ 10 colunas × 2 linhas
for (const l of Object.keys(GROUPS)) {
  const cells = [];
  rows.forEach((row, r) => [...row].forEach((ch, c) => ch === l && cells.push([r, c])));
  const cr = cells.reduce((s, x) => s + x[0], 0) / cells.length;
  const cc = cells.reduce((s, x) => s + x[1], 0) / cells.length;
  let best = null;
  for (const [r, c] of cells) {
    // dentro da região por inteiro, aproximadamente
    const fits = [-MW / 2, MW / 2].every((dx) => get(r, Math.round(c + dx)) === l) && get(r - 1, c) === l && get(r + 1, c) === l;
    const score = depth(r, c, l) * 2 - Math.hypot((r - cr) * 1.6, c - cc) * 0.6 + (fits ? 6 : 0);
    if (!best || score > best.score) best = { score, r, c };
  }
  anchors[l] = { row: best.r, col: best.c };
}

const body = `// ARQUIVO GERADO por scripts/gen-brazil-ascii-map.mjs: não edite à mão.
// Fonte dos limites: giuliano-macedo/geodata-br-states (MIT), derivado de malhas do IBGE.
// Grade ${COLS}x${ROWS}. N=Norte E=Nordeste C=Centro-Oeste D=Sudeste S=Sul, espaço=fora do país.
export const BRAZIL_MASK: string[] = ${JSON.stringify(rows, null, 2)};

export const GENERATED_MARKER_ANCHOR = ${JSON.stringify(anchors)} as const;
`;
writeFileSync(OUT, body);
console.log(rows.join("\n"));
console.log(`grade ${COLS}x${ROWS}`, anchors);

// ---------------------------------------------------------------------------------------------
// Mapas por região (silhueta isolada, recortada na caixa delimitadora da região).
// Saída: src/components/ascii-map/regionMaps.generated.ts
// Caracteres: espaço = fora da região, "o" = preenchimento, "x" = divisa entre estados da região.
// Mesma compensação de proporção (célula = 0,6 × altura) e mesma fonte de limites do mapa nacional.
// Tamanho máximo: REGION_MAX_COLS x REGION_MAX_ROWS (env), a escala é a maior que cabe nos dois.
// ---------------------------------------------------------------------------------------------
const MAX_COLS = Number(process.env.REGION_MAX_COLS ?? 64);
const MAX_ROWS = Number(process.env.REGION_MAX_ROWS ?? 28);
const SLUG_OF = { N: "norte", E: "nordeste", C: "centro-oeste", D: "sudeste", S: "sul" };
const regionMaps = {};
for (const [letter, ufs] of Object.entries(GROUPS)) {
  const own = states.filter((s) => ufs.includes(s.uf));
  const x0 = Math.min(...own.map((s) => s.minx)), x1 = Math.max(...own.map((s) => s.maxx));
  const y0 = Math.min(...own.map((s) => s.miny)), y1 = Math.max(...own.map((s) => s.maxy));
  const cosLat = Math.cos((((y0 + y1) / 2) * Math.PI) / 180);
  const lonSpan = x1 - x0, latSpan = y1 - y0;
  // colunas = k * lonSpan; linhas = colunas * 0,6 * latSpan / (lonSpan * cosLat)
  const k = Math.min(MAX_COLS / lonSpan, MAX_ROWS / (0.6 * (latSpan / cosLat)));
  const cols = Math.round(k * lonSpan);
  const nrows = Math.round(cols * 0.6 * (latSpan / (lonSpan * cosLat)));
  const inOwn = (x, y) => { for (const s of own) {
    if (x < s.minx || x > s.maxx || y < s.miny || y > s.maxy) continue;
    for (const p of s.polys) if (inRing(x, y, p[0]) && !p.slice(1).some((h) => inRing(x, y, h))) return s.uf;
  } return null; };
  const grid = [];
  for (let r = 0; r < nrows; r++) {
    const line = [];
    for (let c = 0; c < cols; c++) {
      const votes = {};
      let hit = 0;
      for (let a = 0; a < SS; a++) for (let b = 0; b < SS; b++) {
        const uf = inOwn(x0 + ((c + (b + 0.5) / SS) / cols) * lonSpan, y1 - ((r + (a + 0.5) / SS) / nrows) * latSpan);
        if (uf) { hit++; votes[uf] = (votes[uf] ?? 0) + 1; }
      }
      line.push(hit / (SS * SS) < 0.4 ? null : Object.entries(votes).sort((p, q) => q[1] - p[1])[0][0]);
    }
    grid.push(line);
  }
  const out = grid.map((line, r) => line.map((uf, c) => {
    if (!uf) return " ";
    const right = line[c + 1], below = grid[r + 1]?.[c];
    return (right && right !== uf) || (below && below !== uf) ? "x" : "o";
  }).join(""));
  regionMaps[SLUG_OF[letter]] = out;
}
const OUT2 = resolve(dirname(OUT), "regionMaps.generated.ts");
writeFileSync(OUT2, `// ARQUIVO GERADO por scripts/gen-brazil-ascii-map.mjs: não edite à mão.
// Fonte dos limites: giuliano-macedo/geodata-br-states (MIT), derivado de malhas do IBGE.
// Silhueta de cada região recortada na sua caixa delimitadora. " " = fora, "o" = região, "x" = divisa entre estados.
export const REGION_MAPS: Record<string, string[]> = ${JSON.stringify(regionMaps, null, 2)};
`);
for (const [s, m] of Object.entries(regionMaps)) console.log(`\n${s} ${m[0].length}x${m.length}\n` + m.join("\n").replace(/o/g, "#").replace(/x/g, "."));
