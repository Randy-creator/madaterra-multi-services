import type { ReactNode } from "react";
import Link from "@/components/ui/Lien";
import Accentue from "@/components/ui/Accentue";
import Fleche from "@/components/ui/Fleche";
import Surtitre from "@/components/ui/Surtitre";

type SectionProps = {
  id?: string;
  children: ReactNode;
};

export function Section({ id, children }: SectionProps) {
  return (
    <section id={id} className="section-site scroll-mt-20">
      <div className="container-site">{children}</div>
    </section>
  );
}

type SectionIntroProps = {
  surtitre: string;
  /** *mots en couleur* entre astérisques. */
  titre: string;
  texte?: string;
  action?: { href: string; label: string };
};

export function SectionIntro({ surtitre, titre, texte, action }: SectionIntroProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" data-revele>
      <div className="max-w-3xl">
        <Surtitre className="mb-4">{surtitre}</Surtitre>
        <h2 className="text-3xl md:text-5xl"><Accentue texte={titre} /></h2>
        {texte ? <p className="chapo mt-5 max-w-2xl">{texte}</p> : null}
      </div>
      {action ? (
        <Link href={action.href} className="lien-fleche group flex-none">
          {action.label}
          <Fleche />
        </Link>
      ) : null}
    </div>
  );
}
