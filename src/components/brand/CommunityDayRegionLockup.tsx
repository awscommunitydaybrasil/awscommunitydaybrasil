import mark from "@/assets/brand/cd-mark-aws-mosaic.svg";
import { locationLine } from "@/config/site";

interface CommunityDayRegionLockupProps {
  year: number;
  regionName: string;
  className?: string;
}

/**
 * Lockup oficial Community Day (branding, pág. 4): marca aws + mosaico, caixa branca
 * "Community Day <ano>" e etiqueta roxa de localização. Textos reais (não imagem).
 */
const CommunityDayRegionLockup = ({ year, regionName, className = "" }: CommunityDayRegionLockupProps) => (
  <div
    className={`font-mono-brand mx-auto inline-flex items-start text-left font-medium text-[#231f20] ${className}`}
    style={{ fontSize: "clamp(14px, 4.4vw, 34px)" }}
  >
    <img src={mark} alt="AWS" className="block w-auto" style={{ height: "2.2em" }} />
    <div className="flex flex-col items-start">
      <span className="flex items-center whitespace-nowrap bg-white px-[0.75em]" style={{ height: "2.2em" }}>
        Community Day {year}
      </span>
      <span className="flex items-center whitespace-nowrap bg-[#7f49a9] px-[0.75em]" style={{ height: "2.2em" }}>
        {locationLine(regionName)}
      </span>
    </div>
  </div>
);

export default CommunityDayRegionLockup;
