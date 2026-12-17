import RegionPage from "@/regions/RegionPage";
import NotFound from "@/pages/NotFound";
import { CURRENT_EDITION, regionPath } from "@/config/site";
import { loadRegion } from "./loader";

interface EditionRegionProps {
  slug: string;
}

const EditionRegion = ({ slug }: EditionRegionProps) => {
  const region = loadRegion(slug);
  if (!region) return <NotFound />;

  return (
    <RegionPage
      {...region}
      edition={{
        year: CURRENT_EDITION.year,
        canonicalPath: regionPath(slug),
        ogImagePath: "/og/home.png",
        themeClass: "theme-cd2027",
        heroLockup: true,
      }}
    />
  );
};

export default EditionRegion;
