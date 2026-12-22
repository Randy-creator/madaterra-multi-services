import Link from "@/components/ui/Lien";
import { HandHeart } from "lucide-react";
import Galerie from "@/components/a-propos/Galerie";
import Manifeste from "@/components/a-propos/Manifeste";
import Etapes from "@/components/sections/Etapes";
import HeroPhoto from "@/components/sections/HeroPhoto";
import Partage from "@/components/sections/Partage";
import { Section, SectionIntro } from "@/components/sections/Section";
import CarteService from "@/components/services/CarteService";
import Fleche from "@/components/ui/Fleche";
import Pastille from "@/components/ui/Pastille";
import { sensDuNom, valeurs } from "@/lib/contenu/a-propos";
import { photo } from "@/lib/contenu/services";
import { getServices, getTextes, metadonnees } from "@/lib/i18n/serveur";

export async function generateMetadata() {
  const t = await getTextes();
  return metadonnees("/a-propos", {
    titre: t.navigation.aPropos,
    description: t.aPropos.description,
  });
}

export default async function AProposPage() {
  const t = await getTextes();
  const services = await getServices();

  return (
    <>
      <HeroPhoto
        image={photo("tana-rova")}
        imageAlt={t.images["tana-rova"]}
        cadrage="object-bottom"
        hauteur="min-h-[85svh]"
        ariane={[{ href: "/", label: t.navigation.accueil }, { label: t.navigation.aPropos }]}
        surtitre={t.aPropos.hero.surtitre}
        titre={t.aPropos.hero.titre}
        texte={t.aPropos.hero.texte}
      >
        <Link href="/devis" className="bouton bouton-primaire">
          {t.actions.demanderDevis}
        </Link>
        <Link href="/contact" className="bouton bouton-contour-clair">
          {t.actions.nousEcrire}
        </Link>
      </HeroPhoto>

      <Manifeste />

      <Section>
        <SectionIntro
          surtitre={t.aPropos.nom.surtitre}
          titre={t.aPropos.nom.titre}
          texte={t.aPropos.nom.texte}
        />
        <ul className="mt-14 grid gap-4 md:grid-cols-3" data-revele-enfants>
          {sensDuNom.map((item) => (
            <li key={item.cle} className="bloc bloc-anime relative overflow-hidden">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -right-2 font-titre text-[9rem] leading-none font-extrabold text-sauge-pale/60 select-none"
              >
                {item.lettre}
              </span>
              <p className={`relative font-titre text-5xl font-extrabold md:text-6xl ${item.couleur}`}>
                {t.aPropos.sensDuNom[item.cle].titre}
              </p>
              <p className="relative mt-6 text-lg text-encre/75">{t.aPropos.sensDuNom[item.cle].texte}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Partage
          image={photo("zebus-baobabs")}
          imageAlt={t.images["zebus-baobabs"]}
          legende={t.legendes.pisteBaobabs}
          cadrage="object-[50%_70%]"
          inverse
          compact
        >
          <SectionIntro
            surtitre={t.aPropos.nosValeurs.surtitre}
            titre={t.aPropos.nosValeurs.titre}
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2" data-revele-enfants>
            {valeurs.map((item, index) => (
              <li key={item.cle} className="bloc bloc-anime p-6! md:p-7!">
                <div className="flex items-center justify-between">
                  <Pastille icone={item.icone} />
                  <span className="numero">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-xl">{t.aPropos.valeurs[item.cle].titre}</h3>
                <p className="mt-2 text-encre/75">{t.aPropos.valeurs[item.cle].texte}</p>
              </li>
            ))}
          </ul>
        </Partage>
      </Section>

      <Section>
        <SectionIntro
          surtitre={t.aPropos.terrain.surtitre}
          titre={t.aPropos.terrain.titre}
          texte={t.aPropos.terrain.texte}
        />
        <Galerie />
      </Section>

      <Section>
        <SectionIntro
          surtitre={t.aPropos.metiers.surtitre}
          titre={t.aPropos.metiers.titre}
          action={{ href: "/services", label: t.actions.tousLesServices }}
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" data-revele-enfants>
          {services.map((service, index) => (
            <CarteService key={service.slug} service={service} index={index} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionIntro
          surtitre={t.aPropos.methode.surtitre}
          titre={t.aPropos.methode.titre}
          texte={t.aPropos.methode.texte}
        />
        <Etapes />
      </Section>

      <Section>
        <Partage
          image={photo("recolte-riz")}
          imageAlt={t.images["recolte-riz"]}
          legende={t.legendes.recolteRiz}
        >
          <SectionIntro surtitre={t.aPropos.fiche.surtitre} titre={t.aPropos.fiche.titre} />
          <dl className="mt-10 divide-y divide-sauge-pale border-y border-sauge-pale">
            {t.aPropos.identite.map(({ titre, texte }) => (
              <div key={titre} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="surtitre pt-1">{titre}</dt>
                <dd className="text-lg text-encre/85">{texte}</dd>
              </div>
            ))}
          </dl>
          <div className="bloc bloc-anime mt-10 flex items-start gap-5">
            <Pastille icone={HandHeart} />
            <div>
              <p className="font-titre text-xl font-bold">{t.aPropos.travaillons.titre}</p>
              <p className="mt-1 text-encre/75">
                {t.aPropos.travaillons.texte}
              </p>
              <Link href="/contact" className="lien-fleche group mt-4">
                {t.actions.nousEcrire}
                <Fleche />
              </Link>
            </div>
          </div>
        </Partage>
      </Section>
    </>
  );
}
