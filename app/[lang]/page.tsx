import Link from "@/components/ui/Lien";
import HeroAccueil from "@/components/accueil/HeroAccueil";
import CarteContact from "@/components/sections/CarteContact";
import Etapes from "@/components/sections/Etapes";
import Partage from "@/components/sections/Partage";
import { Section, SectionIntro } from "@/components/sections/Section";
import ExplorateurServices from "@/components/services/ExplorateurServices";
import Faq from "@/components/ui/Faq";
import Fleche from "@/components/ui/Fleche";
import ListeCoches from "@/components/ui/ListeCoches";
import Pastille from "@/components/ui/Pastille";
import { atouts, publics } from "@/lib/contenu/accueil";
import { photo } from "@/lib/contenu/services";
import { getServices, getTextes, metadonnees } from "@/lib/i18n/serveur";

export async function generateMetadata() {
  return metadonnees("/", { description: (await getTextes()).site.description });
}

export default async function Accueil() {
  const t = await getTextes();
  const produits = (await getServices()).find((service) => service.slug === "produits-locaux");

  return (
    <>
      <HeroAccueil />

      <Section id="services">
        <SectionIntro
          surtitre={t.accueil.services.surtitre}
          titre={t.accueil.services.titre}
          texte={t.accueil.services.texte}
        />
        <ExplorateurServices
          textes={{
            services: t.services,
            images: t.images,
            explorateur: t.explorateur,
            actions: t.actions,
          }}
        />
      </Section>

      <Section>
        <Partage
          image={photo("zebus-baobabs")}
          imageAlt={t.images["zebus-baobabs"]}
          legende={t.legendes.pisteBaobabs}
          cadrage="object-[50%_70%]"
        >
          <SectionIntro
            surtitre={t.accueil.pourquoi.surtitre}
            titre={t.accueil.pourquoi.titre}
            texte={t.accueil.pourquoi.texte}
          />
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2" data-revele-enfants>
            {atouts.map((atout) => (
              <li key={atout.cle} className="group">
                <Pastille icone={atout.icone} />
                <h3 className="mt-5 text-xl">{t.accueil.atouts[atout.cle].titre}</h3>
                <p className="mt-2 text-encre/75">{t.accueil.atouts[atout.cle].texte}</p>
              </li>
            ))}
          </ul>
        </Partage>
      </Section>

      <Section>
        <SectionIntro
          surtitre={t.accueil.methode.surtitre}
          titre={t.accueil.methode.titre}
          texte={t.accueil.methode.texte}
        />
        <Etapes />
        <div
          className="bloc mt-4 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
          data-revele
        >
          <p className="font-titre text-xl font-bold md:text-2xl">
            {t.accueil.methode.appel}
          </p>
          <Link href="/devis" className="bouton bouton-primaire group w-fit">
            {t.actions.decrireBesoin}
            <Fleche />
          </Link>
        </div>
      </Section>

      <Section>
        <SectionIntro
          surtitre={t.accueil.pourQui.surtitre}
          titre={t.accueil.pourQui.titre}
          texte={t.accueil.pourQui.texte}
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-revele-enfants>
          {publics.map((item) => (
            <li key={item.cle} className="bloc bloc-anime flex items-start gap-5">
              <Pastille icone={item.icone} />
              <div>
                <h3 className="text-xl">{t.accueil.publics[item.cle].titre}</h3>
                <p className="mt-1 text-encre/75">{t.accueil.publics[item.cle].texte}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {produits ? (
        <Section>
          <Partage
            image={produits.image}
            imageAlt={produits.imageAlt}
            legende={t.legendes.recolteRiz}
            inverse
          >
            <SectionIntro
              surtitre={t.accueil.terrain.surtitre}
              titre={t.accueil.terrain.titre}
              texte={produits.description}
            />
            <div className="mt-10">
              <ListeCoches elements={produits.prestations} colonnes />
            </div>
            <Link href="/services/produits-locaux" className="lien-fleche group mt-10">
              {t.actions.decouvrirService}
              <Fleche />
            </Link>
          </Partage>
        </Section>
      ) : null}

      <Section>
        <SectionIntro
          surtitre={t.accueil.questions.surtitre}
          titre={t.accueil.questions.titre}
          texte={t.accueil.questions.texte}
          action={{ href: "/contact", label: t.accueil.questions.toutes }}
        />
        <div className="mt-14 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Faq elements={t.faq.slice(0, 4)} />
          <CarteContact />
        </div>
      </Section>
    </>
  );
}
