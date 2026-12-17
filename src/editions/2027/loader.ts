import type { Organizer, RegionConfig, ScheduleItem, Speaker, Sponsor } from "@/regions/types";

export interface EditionRegionProps {
  config: RegionConfig;
  organizers: Organizer[];
  speakers: Speaker[];
  schedule: ScheduleItem[];
  sponsors: Sponsor[];
  volunteers?: Organizer[];
  heroImage: string;
  eventPhoto?: string;
}

const dataModules = import.meta.glob("./*/data/*.json", { eager: true, import: "default" }) as Record<string, unknown>;

const assetModules = import.meta.glob("./*/assets/**/*.{png,jpg,jpeg,svg,webp,avif}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const fileName = (path: string) => path.split("/").pop() ?? path;

/** Assets de uma região de uma pasta (ex.: "speakers"), indexados pelo nome do arquivo. */
const assetMap = (slug: string, folder?: string): Record<string, string> => {
  const prefix = folder ? `./${slug}/assets/${folder}/` : `./${slug}/assets/`;
  return Object.fromEntries(
    Object.entries(assetModules)
      .filter(([path]) => path.startsWith(prefix))
      .map(([path, url]) => [fileName(path), url]),
  );
};

const readData = <T>(slug: string, name: string, fallback: T): T =>
  (dataModules[`./${slug}/data/${name}.json`] as T | undefined) ?? fallback;

/** Monta as props de RegionPage de uma região da edição 2027; null se a pasta não existe. */
export const loadRegion = (slug: string): EditionRegionProps | null => {
  const config = readData<RegionConfig | null>(slug, "config", null);
  if (!config) return null;

  const root = assetMap(slug);
  const speakerPhotos = assetMap(slug, "speakers");
  const sponsorLogos = assetMap(slug, "sponsors");
  const organizerPhotos = assetMap(slug, "organizers");
  const volunteerPhotos = assetMap(slug, "volunteers");

  const organizers = readData<Organizer[]>(slug, "organizers", []).map((o) => ({
    ...o,
    photo: organizerPhotos[fileName(o.photo)] || root[fileName(o.photo)] || o.photo,
  }));
  const speakers = readData<Speaker[]>(slug, "speakers", []).map((s) => ({
    ...s,
    photo: speakerPhotos[fileName(s.photo)] || root[fileName(s.photo)] || s.photo,
  }));
  const sponsors = readData<Sponsor[]>(slug, "sponsors", []).map((s) => ({
    ...s,
    logo: sponsorLogos[fileName(s.logo)] || s.logo,
  }));
  const volunteers = readData<Organizer[]>(slug, "volunteers", [])
    .map((v) => ({ ...v, photo: volunteerPhotos[fileName(v.photo)] || v.photo }))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

  return {
    config,
    organizers,
    speakers,
    schedule: readData<ScheduleItem[]>(slug, "schedule", []),
    sponsors,
    volunteers: volunteers.length ? volunteers : undefined,
    heroImage: config.heroImage ? root[fileName(config.heroImage)] || config.heroImage : "",
  };
};
