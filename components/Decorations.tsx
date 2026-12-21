import type { ReactNode } from "react";

type BlocActionProps = {
  titre: string;
  texte?: string;
  children?: ReactNode;
};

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
    <div className={`max-w-3xl ${centre ? "mx-auto text-center" : ""}`}>
      {surtitre ? (
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-foret">
          {surtitre}
        </p>
      ) : null}
      <h2 className="text-4xl md:text-5xl">{titre}</h2>
      {texte ? <p className="mt-4 text-xl text-encre/85">{texte}</p> : null}
    </div>
  );
}

export function BlocAction({ titre, texte, children }: BlocActionProps) {
  return (
    <section className="bg-sauge px-5 py-20 md:px-8 md:py-28">
      <div className="container-site flex flex-col gap-10 rounded-[2rem] bg-ivoire px-6 py-12 md:flex-row md:items-center md:justify-between md:px-14 md:py-16">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl">{titre}</h2>
          {texte ? <p className="mt-4 text-xl text-encre/85">{texte}</p> : null}
        </div>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}
