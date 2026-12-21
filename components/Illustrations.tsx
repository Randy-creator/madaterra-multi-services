type IllustrationProps = {
  className?: string;
};

export function CarteMadagascar({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 180 340" fill="none" className={className} aria-hidden="true">
      <path
        d="M76 8L92 18L104 40L118 54L128 78L122 102L132 126L146 154L142 182L128 206L116 232L110 264L94 298L80 326L66 314L56 284L60 254L50 226L40 198L34 168L42 140L52 112L54 86L64 58L62 32L68 14Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path
        d="M76 8L92 18L104 40L118 54L128 78L122 102L132 126L146 154L142 182L128 206L116 232L110 264L94 298L80 326L66 314L56 284L60 254L50 226L40 198L34 168L42 140L52 112L54 86L64 58L62 32L68 14Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M76 8L92 18M68 14L76 8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="74" cy="250" r="6" fill="#B8551F" />
      <circle cx="74" cy="250" r="12" stroke="#B8551F" strokeWidth="1.5" opacity="0.5" />
    </svg>
  );
}

export function Baobab({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 160" fill="none" className={className} aria-hidden="true">
      <path
        d="M84 152C84 120 80 100 72 84C64 68 48 64 40 56C56 54 70 58 82 68C74 50 58 42 46 38C66 34 84 42 96 56C104 38 122 30 140 32C126 42 116 54 112 68C126 56 142 52 156 56C142 64 128 72 120 88C112 104 110 126 110 152H84Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path
        d="M76 152C78 118 76 94 66 76M116 152C114 118 116 94 126 76M84 152H110"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M60 76C48 72 38 62 34 50M128 76C142 70 152 60 158 48M96 56C94 42 100 30 112 22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Vanille({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
      <path
        d="M80 148C80 100 74 64 54 32"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M66 92C52 88 40 78 34 66C50 64 62 70 72 80M74 72C86 68 98 58 104 46C88 44 76 52 68 62M60 58C50 52 44 40 42 28C56 32 66 40 72 52"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M54 32C44 24 42 12 46 4C56 10 62 20 60 30M54 32C64 24 76 20 88 22C82 34 70 40 58 38"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Maison({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 180 150" fill="none" className={className} aria-hidden="true">
      <path d="M24 72L90 20L156 72" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path
        d="M36 68V138H144V68"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M74 138V96H106V138" stroke="currentColor" strokeWidth="2" />
      <circle cx="90" cy="52" r="8" fill="currentColor" opacity="0.18" />
      <path d="M20 138H160" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Camion({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 30H118V86H16V30Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M118 50H150L176 72V86H118V50Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M126 58H148L164 72H126V58Z" fill="currentColor" opacity="0.16" />
      <circle cx="50" cy="90" r="12" stroke="currentColor" strokeWidth="2" />
      <circle cx="154" cy="90" r="12" stroke="currentColor" strokeWidth="2" />
      <path d="M16 86V96H190" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
