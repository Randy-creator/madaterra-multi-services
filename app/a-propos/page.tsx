import type { Metadata } from "next";
import Link from "next/link";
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
import { identite, sensDuNom, valeurs } from "@/lib/contenu/a-propos";
import { services } from "@/lib/contenu/services";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez MADATERRA, société basée à Ambohimangakely, Antananarivo, réunissant immobilier, assistance administrative, transport et produits locaux.",
};

export default function AProposPage() {
  return (
    <>
      <HeroPhoto
        image="/images/mada/tana-rova.jpg"
        imageAlt="Le Rova dominant la ville d'Antananarivo"
        cadrage="object-bottom"
        hauteur="min-h-[85svh]"
        ariane={[{ href: "/", label: "Accueil" }, { label: "À propos" }]}
        surtitre="À propos"
        titre={
          <>
            Une entreprise locale, <span className="accent">plusieurs savoir-faire</span>
          </>
        }
        texte="MADATERRA IMMO SERVICE & TRANSPORT réunit quatre métiers au service des particuliers et des professionnels, depuis Ambohimangakely, Antananarivo."
      >
        <Link href="/devis" className="bouton bouton-primaire">
          Demander un devis
        </Link>
        <Link href="/contact" className="bouton bouton-contour-clair">
          Nous écrire
        </Link>
      </HeroPhoto>

      <Manifeste />

      <Section>
        <SectionIntro
          surtitre="Notre nom"
          titre={
            <>
              Pourquoi <span className="accent">« Madaterra »</span> ?
            </>
          }
          texte="Un nom qui dit d'où nous venons et ce que nous faisons."
        />
        <ul className="mt-14 grid gap-4 md:grid-cols-3" data-revele-enfants>
          {sensDuNom.map((item) => (
            <li key={item.titre} className="bloc bloc-anime relative overflow-hidden">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -right-2 font-titre text-[9rem] leading-none font-extrabold text-sauge-pale/60 select-none"
              >
                {item.lettre}
              </span>
              <p className={`relative font-titre text-5xl font-extrabold md:text-6xl ${item.couleur}`}>
                {item.titre}
              </p>
              <p className="relative mt-6 text-lg text-encre/75">{item.texte}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Partage
          image="/images/mada/zebus-baobabs.jpg"
          imageAlt="Zébus et habitants sur la piste bordée de baobabs"
          legende="Sur la piste des baobabs."
          cadrage="object-[50%_70%]"
          inverse
          compact
        >
          <SectionIntro
            surtitre="Nos valeurs"
            titre={
              <>
                Ce qui guide <span className="accent">chacune de nos missions</span>
              </>
            }
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2" data-revele-enfants>
            {valeurs.map((item, index) => (
              <li key={item.titre} className="bloc bloc-anime p-6! md:p-7!">
                <div className="flex items-center justify-between">
                  <Pastille icone={item.icone} />
                  <span className="numero">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-xl">{item.titre}</h3>
                <p className="mt-2 text-encre/75">{item.texte}</p>
              </li>
            ))}
          </ul>
        </Partage>
      </Section>

      <Section>
        <SectionIntro
          surtitre="Notre terrain"
          titre={
            <>
              Madagascar, <span className="accent">notre point d&apos;ancrage</span>
            </>
          }
          texte="Des hautes terres aux routes de l'île, en passant par la capitale : c'est ici que nous vivons et travaillons."
        />
        <Galerie />
      </Section>

      <Section>
        <SectionIntro
          surtitre="Nos métiers"
          titre={
            <>
              Quatre savoir-faire, <span className="accent">une même exigence</span>
            </>
          }
          action={{ href: "/services", label: "Tous les services" }}
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" data-revele-enfants>
          {services.map((service, index) => (
            <CarteService key={service.slug} service={service} index={index} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionIntro
          surtitre="Notre façon de faire"
          titre={
            <>
              Un accompagnement <span className="accent">en trois temps</span>
            </>
          }
          texte="Quelle que soit votre demande, la démarche reste la même."
        />
        <Etapes />
      </Section>

      <Section>
        <Partage
          image="/images/mada/recolte-riz.jpg"
          imageAlt="Récolte du riz à la main"
          legende="Récolte du riz, région d'Antananarivo."
        >
          <SectionIntro surtitre="Fiche d'identité" titre="En bref" />
          <dl className="mt-10 divide-y divide-sauge-pale border-y border-sauge-pale">
            {identite.map(([titre, texte]) => (
              <div key={titre} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="surtitre pt-1">{titre}</dt>
                <dd className="text-lg text-encre/85">{texte}</dd>
              </div>
            ))}
          </dl>
          <div className="bloc bloc-anime mt-10 flex items-start gap-5">
            <Pastille icone={HandHeart} />
            <div>
              <p className="font-titre text-xl font-bold">Travaillons ensemble</p>
              <p className="mt-1 text-encre/75">
                Un projet, une question ? Parlez-nous de votre besoin, même s&apos;il n&apos;est pas
                encore précis.
              </p>
              <Link href="/contact" className="lien-fleche group mt-4">
                Nous écrire
                <Fleche />
              </Link>
            </div>
          </div>
        </Partage>
      </Section>
    </>
  );
}
