import Link from "@/components/ui/Lien";
import HeroPhoto from "@/components/sections/HeroPhoto";
import { Section, SectionIntro } from "@/components/sections/Section";
import Coordonnees from "@/components/ui/Coordonnees";
import Faq from "@/components/ui/Faq";
import { photo } from "@/lib/contenu/services";
import { getServices, getTextes, metadonnees } from "@/lib/i18n/serveur";
import Formulaire from "./Formulaire";

export async function generateMetadata() {
  const t = await getTextes();
  return metadonnees("/contact", {
    titre: t.navigation.contact,
    description: t.pageContact.description,
  });
}

export default async function ContactPage() {
  const t = await getTextes();
  const services = await getServices();

  return (
    <>
      <HeroPhoto
        image={photo("tana-centre")}
        imageAlt={t.images["tana-centre"]}
        hauteur="min-h-[70svh]"
        ariane={[{ href: "/", label: t.navigation.accueil }, { label: t.navigation.contact }]}
        surtitre={t.pageContact.surtitre}
        titre={t.pageContact.titre}
        texte={t.pageContact.texte}
      />

      <Section>
        <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr]" data-revele-enfants>
          <div className="bloc">
            <h2 className="text-2xl md:text-3xl">{t.pageContact.coordonnees}</h2>
            <Coordonnees textes={t.coordonnees} variante="detaillee" avecDelai className="mt-8" />
          </div>

          <div className="bloc">
            <h2 className="text-2xl md:text-3xl">{t.pageContact.envoyer}</h2>
            <p className="mt-2 text-encre/70">
              {t.pageContact.consigne.avant}
              <Link href="/devis" className="font-semibold text-foret underline underline-offset-4">
                {t.pageContact.consigne.lien}
              </Link>
              {t.pageContact.consigne.apres}
            </p>
            <Formulaire
              sujets={services.map(({ slug, titre }) => ({ slug, titre }))}
              textes={t.formulaireContact}
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionIntro
          surtitre={t.pageContact.questions.surtitre}
          titre={t.pageContact.questions.titre}
          texte={t.pageContact.questions.texte}
        />
        <div className="mt-14">
          <Faq elements={t.faq} />
        </div>
      </Section>
    </>
  );
}
