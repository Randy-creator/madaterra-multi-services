import { ArrowRight } from "lucide-react";

/* Flèche qui glisse au survol de son parent (classe "group"). */
export default function Fleche() {
  return (
    <ArrowRight
      strokeWidth={1.75}
      aria-hidden="true"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
    />
  );
}
