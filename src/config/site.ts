export const SITE_URL = "https://awscommunityday.com.br";

export const CURRENT_EDITION = { year: 2027, base: "/2027" } as const;
export const ARCHIVE_2026 = { year: 2026, base: "/2026" } as const;

/**
 * Linha de localização abaixo do logo nas páginas regionais.
 * false => "Sul"; true => "Sul - Brasil". Único ponto para alternar.
 */
export const LOCATION_LINE_WITH_COUNTRY = false;

export const locationLine = (regionName: string) =>
  LOCATION_LINE_WITH_COUNTRY ? `${regionName} - Brasil` : regionName;

export type RegionSlug = "centro-oeste" | "nordeste" | "norte" | "sudeste" | "sul";

export interface RegionInfo {
  slug: RegionSlug;
  name: string;
  /** Cor da região no mapa ASCII da home. */
  mapColor: string;
  /** Caractere usado para desenhar a região no mapa ASCII. */
  glyph: string;
}

export const REGIONS: RegionInfo[] = [
  { slug: "norte", name: "Norte", mapColor: "#66C430", glyph: "#" },
  { slug: "nordeste", name: "Nordeste", mapColor: "#F03596", glyph: "%" },
  { slug: "centro-oeste", name: "Centro-Oeste", mapColor: "#9566BD", glyph: "@" },
  { slug: "sudeste", name: "Sudeste", mapColor: "#3078C6", glyph: "&" },
  { slug: "sul", name: "Sul", mapColor: "#D3D2D2", glyph: "*" },
];

/** Página da região na edição vigente (2027). */
export const regionPath = (slug: string) => `${CURRENT_EDITION.base}/${slug}/`;

/** Página da região em uma edição arquivada (ex.: 2026). */
export const archivedRegionPath = (year: number, slug: string) => `/${year}/${slug}/`;

export interface PreviousEdition {
  year: string;
  location: string;
  description: string;
  link: string;
  /** true quando o link é uma rota interna do SPA. */
  internal?: boolean;
}

export const PREVIOUS_EDITIONS: PreviousEdition[] = [
  {
    year: "2026",
    location: "Cinco regiões do Brasil",
    description: "Centro-Oeste, Nordeste, Norte, Sudeste e Sul",
    link: "/2026/",
    internal: true,
  },
  {
    year: "Setembro 2025",
    location: "Campinas / SP",
    description: "Edição realizada no Expo Dom Pedro",
    link: `${import.meta.env.BASE_URL}hist/2025-dec/index.html`,
  },
  {
    year: "Novembro 2024",
    location: "Goiânia e Florianópolis",
    description: "Edição simultânea em duas cidades",
    link: `${import.meta.env.BASE_URL}hist/2024-nov/index.html`,
  },
  {
    year: "2023",
    location: "Ribeirão Preto / SP",
    description: "Confira os podcasts da edição",
    link: "https://youtube.com/playlist?list=PLM7HrN8Vfc3o3H6LK-iR7SNq5pPNWfgtF&si=duFt9rD1N78tyF3Z",
  },
  {
    year: "2022",
    location: "Online",
    description: "Edição on-line",
    link: "https://youtube.com/playlist?list=PLM7HrN8Vfc3qkHf4siwu-S6TI3MzQBQ25&si=MbGxr-45Ku2PeB32",
  },
  {
    year: "2021",
    location: "Online",
    description: "Edição on-line",
    link: "https://youtube.com/playlist?list=PL7D77BqXy3EPzqoHxUtT2ZfJ4uRLV2Apt&si=dhI8shGmEX08sXAB",
  },
  {
    year: "2020",
    location: "Online",
    description: "Edição on-line",
    link: "https://www.youtube.com/playlist?list=PL7D77BqXy3EP7qajLWNW6UYOsaGXKj69Q",
  },
];
