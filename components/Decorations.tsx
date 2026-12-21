import type { ReactNode } from "react";

type FeuilleProps = {
  className?: string;
};

export function Feuille({ className = "" }: FeuilleProps) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 132C60 132 12 108 12 62C12 33 33 12 60 8C87 12 108 33 108 62C108 108 60 132 60 132Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path
        d="M60 8V132M60 96C46 84 34 72 28 56M60 78C74 66 84 52 88 38"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

type SpiraleProps = {
  className?: string;
};

export function Spirale({ className = "" }: SpiraleProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <path
        d="M70 70C70 53 83 40 99 40C118 40 130 57 126 75C122 98 100 114 76 110C48 106 30 84 32 58C34 29 59 9 89 11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}

type CollierProps = {
  className?: string;
};

export function Collier({ className = "" }: CollierProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="38" fill="currentColor" opacity="0.18" />
      <circle
        cx="50"
        cy="50"
        r="38"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 7"
      />
    </svg>
  );
}

type SectionIntroProps = {
  surtitre?: string;
  titre: string;
  texte?: string;
  align?: "gauche" | "centre";
};

export function SectionIntro({
  surtitre,
  titre,
  texte,
  align = "gauche",
}: SectionIntroProps) {
  return (
    <div
      className={`${align === "centre" ? "mx-auto text-center" : ""} max-w-2xl`}
    >
      {surtitre ? (
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-foret">
          {surtitre}
        </p>
      ) : null}
      <h2 className="text-3xl md:text-4xl">{titre}</h2>
      {texte ? <p className="mt-4 text-lg text-encre/85">{texte}</p> : null}
    </div>
  );
}

type BlocActionProps = {
  titre: string;
  texte: string;
  children?: ReactNode;
};

export function BlocAction({ titre, texte, children }: BlocActionProps) {
  return (
    <section className="bg-sauge px-5 py-14 md:px-8 md:py-20">
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 overflow-hidden rounded-[2rem] bg-ivoire px-6 py-10 md:flex-row md:items-center md:justify-between md:px-12 md:py-14">
        <Feuille className="pointer-events-none absolute -right-6 -bottom-14 h-56 w-56 text-foret" />
        <div className="relative max-w-xl">
          <h2 className="text-3xl md:text-4xl">{titre}</h2>
          <p className="mt-4 text-lg text-encre/85">{texte}</p>
        </div>
        <div className="relative flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}
