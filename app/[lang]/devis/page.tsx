import HeroPhoto from "@/components/sections/HeroPhoto";
import { Section } from "@/components/sections/Section";
import Coordonnees from "@/components/ui/Coordonnees";
import Pastille from "@/components/ui/Pastille";
import { suiteDemande } from "@/lib/contenu/devis";
import { photo } from "@/lib/contenu/services";
import { getServices, getTextes, metadonnees } from "@/lib/i18n/serveur";
import FormulaireDevis from "./FormulaireDevis";

export async function generateMetadata() {
  const t = await getTextes();
  return metadonnees("/devis", {
    titre: t.pageDevis.titre,
    description: t.pageDevis.description,
  });
}

export default async function DevisPage() {
  const t = await getTextes();
  const services = await getServices();

  return (
    <>
      <HeroPhoto
        image={photo("riz")}
        imageAlt={t.images.riz}
        hauteur="min-h-[70svh]"
        ariane={[{ href: "/", label: t.navigation.accueil }, { label: t.pageDevis.titre }]}
        surtitre={t.pageDevis.surtitre}
        titre={t.pageDevis.titre}
        texte={t.pageDevis.texte}
      />

      <Section>
        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <div className="bloc" data-revele>
            <h2 className="text-2xl md:text-3xl">{t.pageDevis.votreProjet}</h2>
            <p className="mt-2 text-encre/70">
              {t.pageDevis.consigne}
            </p>
            <FormulaireDevis
              services={services.map(({ slug, titre }) => ({ slug, titre }))}
              textes={t.formulaireDevis}
            />
          </div>

          <div className="grid content-start gap-4" data-revele-enfants>
            <div className="bloc">
              <h2 className="text-2xl">{t.pageDevis.apres}</h2>
              <ol className="mt-8 space-y-7">
                {suiteDemande.map((etape, index) => (
                  <li key={etape.cle} className="group flex gap-4">
                    <Pastille icone={etape.icone} className="pastille-reactive" />
                    <div>
                      <p className="numero">0{index + 1}</p>
                      <p className="mt-1 font-titre text-lg font-bold">{t.pageDevis.suite[etape.cle].titre}</p>
                      <p className="mt-1 text-encre/75">{t.pageDevis.suite[etape.cle].texte}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bloc">
              <h2 className="text-2xl">{t.pageDevis.joindre}</h2>
              <Coordonnees textes={t.coordonnees} className="mt-6 text-encre/85" />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
