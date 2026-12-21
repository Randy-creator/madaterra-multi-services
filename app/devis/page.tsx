import type { Metadata } from "next";
import HeroPhoto from "@/components/sections/HeroPhoto";
import { Section } from "@/components/sections/Section";
import Coordonnees from "@/components/ui/Coordonnees";
import Pastille from "@/components/ui/Pastille";
import { suiteDemande } from "@/lib/contenu/devis";
import { services } from "@/lib/contenu/services";
import FormulaireDevis from "./FormulaireDevis";

export const metadata: Metadata = {
  title: "Demander un devis",
  description:
    "Demandez un devis à MADATERRA pour un projet immobilier, une démarche administrative, un transport ou un approvisionnement en produits locaux.",
};

export default function DevisPage() {
  return (
    <>
      <HeroPhoto
        image="/images/mada/riz.jpg"
        imageAlt="Épis de riz mûrs dans une rizière malgache"
        hauteur="min-h-[70svh]"
        ariane={[{ href: "/", label: "Accueil" }, { label: "Demander un devis" }]}
        surtitre="Devis"
        titre="Demander un devis"
        texte="Quelques informations suffisent pour que nous puissions étudier votre projet. La demande est sans engagement."
      />

      <Section>
        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <div className="bloc" data-revele>
            <h2 className="text-2xl md:text-3xl">Votre projet</h2>
            <p className="mt-2 text-encre/70">
              Les champs marqués d&apos;un astérisque sont obligatoires.
            </p>
            <FormulaireDevis services={services.map(({ slug, titre }) => ({ slug, titre }))} />
          </div>

          <div className="grid content-start gap-4" data-revele-enfants>
            <div className="bloc">
              <h2 className="text-2xl">Après votre demande</h2>
              <ol className="mt-8 space-y-7">
                {suiteDemande.map((etape, index) => (
                  <li key={etape.titre} className="group flex gap-4">
                    <Pastille icone={etape.icone} className="pastille-reactive" />
                    <div>
                      <p className="numero">0{index + 1}</p>
                      <p className="mt-1 font-titre text-lg font-bold">{etape.titre}</p>
                      <p className="mt-1 text-encre/75">{etape.texte}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bloc">
              <h2 className="text-2xl">Vous préférez nous joindre ?</h2>
              <Coordonnees className="mt-6 text-encre/85" />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
