import lockup from "@/assets/brand/cd-lockup.png";

interface CommunityDayLockupProps {
  className?: string;
}

const CommunityDayLockup = ({ className = "" }: CommunityDayLockupProps) => (
  <span className={`inline-flex items-center gap-3 ${className}`}>
    <img src={lockup} alt="AWS" className="h-8 w-auto" />
    <span className="font-mono-brand hidden text-sm font-medium text-foreground sm:inline sm:text-base">Community Day Brasil</span>
  </span>
);

export default CommunityDayLockup;
