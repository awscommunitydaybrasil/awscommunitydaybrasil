import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it } from "vitest";
import { REGIONS } from "@/config/site";
import type { RegionConfig } from "@/regions/types";
import { REGION_ASCII } from "@/components/brand/regionAscii.generated";
import EditionRegion from "./EditionRegion";

const dataModules = import.meta.glob("./*/data/*.json", { eager: true, import: "default" }) as Record<string, unknown>;

const configKeys = [
  "regionName",
  "subtitle",
  "targetDate",
  "heroImage",
  "location",
  "registration",
  "socialLinks",
  "userGroups",
  "contact",
] as const;

describe.each(REGIONS)("edição 2027 — $slug", ({ slug, name }) => {
  beforeAll(() => {
    // jsdom não implementa IntersectionObserver (usado por RegionHeader e useScrollAnimation).
    class IO {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    }
    (globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = IO;
  });

  it("tem JSON com o formato esperado", () => {
    const config = dataModules[`./${slug}/data/config.json`] as RegionConfig;
    for (const key of configKeys) expect(config).toHaveProperty(key);
    expect(config.regionName).toBe(name);
    expect(typeof config.location.venue).toBe("string");
    expect(typeof config.location.city).toBe("string");
    expect(typeof config.registration.url).toBe("string");
    expect(Array.isArray(config.userGroups)).toBe(true);
    for (const file of ["speakers", "schedule", "sponsors", "organizers", "volunteers"]) {
      expect(Array.isArray(dataModules[`./${slug}/data/${file}.json`])).toBe(true);
    }
  });

  it("renderiza com dados vazios mostrando 'Em breve'", () => {
    render(
      <HelmetProvider>
        <MemoryRouter>
          <EditionRegion slug={slug} />
        </MemoryRouter>
      </HelmetProvider>,
    );
    expect(screen.getAllByText(/Em breve/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(new RegExp(name, "i")).length).toBeGreaterThan(0);
  });

  it("mostra o nome da região em ASCII, h1 acessível e 'Edição [cidade]'", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter>
          <EditionRegion slug={slug} />
        </MemoryRouter>
      </HelmetProvider>,
    );
    expect(screen.getByRole("heading", { level: 1, name: name })).toBeTruthy();
    expect(container.querySelector('pre[aria-hidden="true"], [aria-hidden="true"] pre')).not.toBeNull();
    expect(screen.getByText("Edição [cidade]")).toBeTruthy();
    expect(REGION_ASCII[name].length).toBeGreaterThan(0);
  });
});
