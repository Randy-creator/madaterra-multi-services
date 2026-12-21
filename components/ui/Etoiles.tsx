const BRANCHE =
  "M12 0C12.7 6.5 17.5 11.3 24 12C17.5 12.7 12.7 17.5 12 24C11.3 17.5 6.5 12.7 0 12C6.5 11.3 11.3 6.5 12 0Z";

type EtoilesProps = {
  inverse?: boolean;
  clair?: boolean;
};

export default function Etoiles({ inverse = false, clair = false }: EtoilesProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center gap-0.5 ${clair ? "text-sauge-pale" : "text-argile"} ${
        inverse ? "flex-row-reverse" : ""
      }`}
    >
      <svg viewBox="0 0 24 24" className="etoile h-4 w-4">
        <path d={BRANCHE} fill="currentColor" />
      </svg>
      <svg viewBox="0 0 24 24" className="etoile etoile-petite -mt-2.5 h-2.5 w-2.5 opacity-70">
        <path d={BRANCHE} fill="currentColor" />
      </svg>
    </span>
  );
}
