type IllustrationProps = {
  className?: string;
};

const trait = {
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

export function ReseauMadagascar({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 260 220" className={className} aria-hidden="true">
      <path
        d="M96 18L118 30L134 54L152 72L154 100L168 122L170 150L152 180L134 200L118 186L108 156L92 132L84 104L72 78L76 48L88 26Z"
        fill="currentColor"
        opacity="0.1"
      />
      <path
        d="M96 18L118 30L134 54L152 72L154 100L168 122L170 150L152 180L134 200L118 186L108 156L92 132L84 104L72 78L76 48L88 26Z"
        {...trait}
      />
      <path d="M88 26L134 54L154 100L168 122L152 180L118 186L84 104Z" {...trait} opacity="0.45" />
      <circle cx="88" cy="26" r="5" fill="#B8551F" />
      <circle cx="154" cy="100" r="5" fill="#B8551F" />
      <circle cx="152" cy="180" r="5" fill="#B8551F" />
      <circle cx="118" cy="186" r="5" fill="#B8551F" />
      <path d="M88 26L154 100L152 180L118 186" stroke="#B8551F" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.8" />
    </svg>
  );
}

export function ImmobilierConnecte({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <path d="M28 96L120 28L212 96" {...trait} />
      <path d="M48 88V170H192V88" {...trait} />
      <path d="M100 170V120H140V170" {...trait} />
      <rect x="70" y="104" width="24" height="22" rx="4" {...trait} />
      <rect x="146" y="104" width="24" height="22" rx="4" {...trait} />
      <path d="M120 28V12" {...trait} />
      <circle cx="120" cy="10" r="5" fill="#B8551F" />
      <path d="M212 96V64" stroke="#B8551F" strokeWidth="1.5" strokeDasharray="4 5" />
      <rect x="202" y="46" width="20" height="14" rx="4" fill="currentColor" opacity="0.18" />
    </svg>
  );
}

export function DossiersNumeriques({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <rect x="54" y="34" width="132" height="140" rx="14" {...trait} />
      <path d="M78 66H162M78 90H162M78 114H132" {...trait} opacity="0.7" />
      <circle cx="166" cy="146" r="22" fill="currentColor" opacity="0.16" />
      <path d="M158 146L164 152L176 138" stroke="#B8551F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M54 60H36V160C36 170 44 178 54 178H76" {...trait} opacity="0.5" />
    </svg>
  );
}

export function LogistiqueRoute({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <path d="M22 150C60 150 52 88 96 88C140 88 128 42 218 42" stroke="#B8551F" strokeWidth="2" strokeDasharray="6 7" fill="none" />
      <rect x="44" y="96" width="76" height="46" rx="8" {...trait} />
      <path d="M120 110H150L172 130V142H120V110Z" {...trait} />
      <circle cx="68" cy="146" r="10" {...trait} />
      <circle cx="154" cy="146" r="10" {...trait} />
      <circle cx="218" cy="42" r="7" fill="#B8551F" />
      <circle cx="218" cy="42" r="14" stroke="#B8551F" strokeWidth="1.5" opacity="0.5" />
      <path d="M22 164H202" {...trait} opacity="0.4" />
    </svg>
  );
}

export function ProduitsReseau({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <path d="M120 170V96" {...trait} />
      <path d="M120 118C94 110 74 88 68 60C96 62 116 80 124 104" {...trait} />
      <path d="M120 100C146 90 166 68 172 42C144 44 124 62 116 86" {...trait} />
      <circle cx="68" cy="60" r="6" fill="#B8551F" />
      <circle cx="172" cy="42" r="6" fill="#B8551F" />
      <circle cx="120" cy="170" r="7" fill="currentColor" opacity="0.25" />
      <path d="M68 60L120 118L172 42" stroke="#B8551F" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.7" />
      <path d="M88 170H152" {...trait} />
    </svg>
  );
}

export function NuageDonnees({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 160" className={className} aria-hidden="true">
      <path d="M64 112C42 112 28 96 28 78C28 60 42 46 60 46C66 28 84 16 104 16C128 16 148 34 152 58C172 58 188 74 188 94C188 106 180 112 168 112H64Z" fill="currentColor" opacity="0.12" />
      <path d="M64 112C42 112 28 96 28 78C28 60 42 46 60 46C66 28 84 16 104 16C128 16 148 34 152 58C172 58 188 74 188 94C188 106 180 112 168 112H64Z" {...trait} />
      <circle cx="86" cy="72" r="5" fill="#B8551F" />
      <circle cx="120" cy="72" r="5" fill="#B8551F" />
      <circle cx="154" cy="72" r="5" fill="#B8551F" />
      <path d="M86 72C110 52 132 92 154 72" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
    </svg>
  );
}
