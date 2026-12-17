import { afterEach, describe, expect, it, vi } from "vitest";
import {
  HERO_ART_REDUCED_STEPS,
  REDUCED_MOTION_PLAYS_ONCE,
  createHeroArtOnce,
  nextHeroArtState,
  shouldAnimateHeroArt,
  shouldPlayHeroArtOnce,
  type HeroArtState,
} from "./heroArt";
import { REGION_MAPS } from "@/components/ascii-map/regionMaps.generated";
import { REGIONS } from "@/config/site";
import { REGION_ASCII, REGION_ASCII_COMPACT } from "./regionAscii.generated";

describe("estado da arte do hero", () => {
  it("alterna entre letras e mapa", () => {
    expect(nextHeroArtState("letters")).toBe("map");
    expect(nextHeroArtState("map")).toBe("letters");
  });
  it("o loop contínuo não roda com movimento reduzido nem com a aba oculta", () => {
    expect(shouldAnimateHeroArt(true, false)).toBe(false);
    expect(shouldAnimateHeroArt(false, true)).toBe(false);
    expect(shouldAnimateHeroArt(false, false)).toBe(true);
  });
  it("movimento reduzido toca um único ciclo; sem redução segue em loop", () => {
    expect(REDUCED_MOTION_PLAYS_ONCE).toBe(true);
    expect(shouldPlayHeroArtOnce(true)).toBe(true);
    expect(shouldPlayHeroArtOnce(false)).toBe(false);
  });
});

describe("ciclo único (movimento reduzido)", () => {
  afterEach(() => vi.useRealTimers());
  const total = HERO_ART_REDUCED_STEPS.reduce((n, s) => n + s.delayMs, 0);

  it("é curto e limitado (<= 10s)", () => {
    expect(total).toBeLessThanOrEqual(10_000);
  });
  it("letras -> mapa -> letras e para nas letras, sem reiniciar", () => {
    vi.useFakeTimers();
    const seen: HeroArtState[] = [];
    const once = createHeroArtOnce((s) => seen.push(s));
    once.start();
    once.start(); // idempotente
    vi.advanceTimersByTime(total + 60_000);
    expect(seen).toEqual(["map", "letters"]);
    expect(once.isDone()).toBe(true);
    once.start();
    vi.advanceTimersByTime(60_000);
    expect(seen).toEqual(["map", "letters"]);
  });
  it("pausa e retoma de onde parou, depois termina", () => {
    vi.useFakeTimers();
    const seen: HeroArtState[] = [];
    const once = createHeroArtOnce((s) => seen.push(s));
    once.start();
    vi.advanceTimersByTime(HERO_ART_REDUCED_STEPS[0].delayMs - 500);
    once.pause();
    vi.advanceTimersByTime(60_000);
    expect(seen).toEqual([]);
    once.start();
    vi.advanceTimersByTime(499);
    expect(seen).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(seen).toEqual(["map"]);
    vi.advanceTimersByTime(HERO_ART_REDUCED_STEPS[1].delayMs);
    expect(seen).toEqual(["map", "letters"]);
  });
});

describe("mapas ASCII por região", () => {
  it.each(REGIONS.map((r) => r.slug))("%s: grade retangular, não vazia, só caracteres esperados", (slug) => {
    const rows = REGION_MAPS[slug];
    expect(rows.length).toBeGreaterThan(10);
    const w = rows[0].length;
    expect(w).toBeGreaterThan(20);
    for (const row of rows) {
      expect(row.length).toBe(w);
      expect(row).toMatch(/^[ ox]*$/);
    }
    expect(rows.join("").split("o").length - 1).toBeGreaterThan(100);
    // recortado na caixa delimitadora (topo e base)
    expect(rows[0].trim()).not.toBe("");
    expect(rows[rows.length - 1].trim()).not.toBe("");
  });
  it("todas as regiões têm letras largas e compactas", () => {
    for (const { name } of REGIONS) {
      expect(REGION_ASCII[name]).toBeTruthy();
      expect(REGION_ASCII_COMPACT[name]).toBeTruthy();
    }
  });
});
