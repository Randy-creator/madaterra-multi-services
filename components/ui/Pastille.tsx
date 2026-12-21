import type { LucideIcon } from "lucide-react";

type PastilleProps = {
  icone: LucideIcon;
  className?: string;
};

export default function Pastille({ icone: Icone, className = "" }: PastilleProps) {
  return (
    <span className={`pastille ${className}`}>
      <Icone strokeWidth={1.5} aria-hidden="true" className="h-5 w-5" />
    </span>
  );
}
