import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/ui/Lien";
import { ChevronRight } from "lucide-react";
import Accentue from "@/components/ui/Accentue";
import Surtitre from "@/components/ui/Surtitre";
import { getTextes } from "@/lib/i18n/serveur";

type Ariane = { href?: string; label: string }[];

type HeroPhotoProps = {
  image: string;
  imageAlt: string;
  /** *mots en couleur* entre astérisques. */
  titre: string;
  surtitre?: string;
  texte?: string;
  ariane?: Ariane;
  /** Boutons d'action sous le texte. */
  children?: ReactNode;
  /** Contenu affiché en bas de la photo (repères, etc.). */
  bas?: ReactNode;
  hauteur?: string;
  cadrage?: string;
};

const delai = (ms: number) => ({ "--delai": `${ms}ms` }) as CSSProperties;

/* Photo plein écran en tête de page, sous l'en-tête transparent. */
export default function HeroPhoto({
  image,
  imageAlt,
  titre,
  surtitre,
  texte,
  ariane,
  children,
  bas,
  hauteur = "min-h-[100svh]",
  cadrage = "object-center",
}: HeroPhotoProps) {
  return (
    <section
      data-hero
      className={`relative -mt-(--hauteur-entete) flex flex-col overflow-hidden bg-encre text-white ${hauteur}`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className={`zoom-lent object-cover ${cadrage}`}
      />
      <div className="voile" aria-hidden="true" />

      <div className="container-site relative flex flex-1 flex-col justify-end pt-28 pb-10 md:pb-12">
        {ariane ? <FilAriane elements={ariane} /> : null}
        {surtitre ? (
          <Surtitre className="entree mb-5 text-sauge-pale">{surtitre}</Surtitre>
        ) : null}
        <h1
          className="entree max-w-4xl text-[2.6rem] leading-[1.04] sm:text-6xl xl:text-[4.5rem] 2xl:text-[5.25rem]"
          style={delai(100)}
        >
          <Accentue texte={titre} />
        </h1>
        {texte ? (
          <p className="entree mt-7 max-w-2xl text-lg text-white/85 md:text-xl" style={delai(220)}>
            {texte}
          </p>
        ) : null}
        {children ? (
          <div className="entree mt-10 flex flex-wrap gap-3" style={delai(340)}>
            {children}
          </div>
        ) : null}
        {bas ? (
          <div className="entree mt-12" style={delai(480)}>
            {bas}
          </div>
        ) : null}
      </div>
    </section>
  );
}

async function FilAriane({ elements }: { elements: Ariane }) {
  const t = await getTextes();

  return (
    <nav aria-label={t.entete.filAriane} className="entree mb-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/75">
        {elements.map((element, index) => (
          <li key={element.label} className="flex items-center gap-1.5">
            {index > 0 ? <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" /> : null}
            {element.href ? (
              <Link href={element.href} className="hover:text-white hover:underline">
                {element.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-white">
                {element.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
