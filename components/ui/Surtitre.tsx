import type { ReactNode } from "react";
import Etoiles from "@/components/ui/Etoiles";

type SurtitreProps = {
  children: ReactNode;
  className?: string;
  clair?: boolean;
};

export default function Surtitre({ children, className = "", clair = false }: SurtitreProps) {
  return (
    <p className={`surtitre flex items-center gap-3 ${className}`}>
      <Etoiles clair={clair} />
      {children}
    </p>
  );
}
