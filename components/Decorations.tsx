import type { ReactNode } from "react";

export function SectionIntro({
  surtitre,
  titre,
  texte,
  centre = false,
}: {
  surtitre?: string;
  titre: string;
  texte?: string;
  centre?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${centre ? "mx-auto text-center" : ""}`}>
      {surtitre ? <p className="surtitre mb-3">{surtitre}</p> : null}
      <h2 className="text-3xl md:text-4xl">{titre}</h2>
      {texte ? (
        <p className="mt-4 text-base text-encre/85 md:text-lg">{texte}</p>
      ) : null}
    </div>
  );
}

export function BlocAction({
  titre,
  texte,
  children,
}: {
  titre: string;
  texte?: string;
  children?: ReactNode;
}) {
  return (
    <section className="section-site bg-sauge">
      <div className="container-site">
        <div className="panneau-foret flex flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between md:gap-12 md:px-10 md:py-12">
          <div className="surface-pointillee pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
          <div className="absolute -right-16 -bottom-24 h-72 w-72 rounded-full border border-creme/20" aria-hidden="true" />
          <div className="absolute -right-4 -bottom-12 h-44 w-44 rounded-full border border-creme/20" aria-hidden="true" />

          <div className="relative max-w-2xl">
            <p className="surtitre mb-3 text-sauge-pale">Échangeons</p>
            <h2 className="text-3xl md:text-4xl">{titre}</h2>
            {texte ? (
              <p className="mt-4 text-base text-creme/90 md:text-lg">{texte}</p>
            ) : null}
          </div>
          <div className="relative flex flex-wrap items-center gap-3 md:justify-end">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
