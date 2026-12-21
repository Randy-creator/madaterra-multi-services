import Link from "next/link";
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
import { questions } from "@/lib/contenu/faq";
import { getServiceBySlug } from "@/lib/contenu/services";

export default function Accueil() {
  const produits = getServiceBySlug("produits-locaux");

  return (
    <>
      <HeroAccueil />

      <Section id="services">
        <SectionIntro
          surtitre="Nos services"
          titre={
            <>
              Quatre métiers, <span className="accent">une seule équipe</span>
            </>
          }
          texte="Une entreprise malgache qui réunit quatre métiers pour simplifier vos projets : trouver un bien, mener une démarche, transporter, s'approvisionner en produits d'ici. Choisissez un service pour en savoir plus."
        />
        <ExplorateurServices />
      </Section>

      <Section>
        <Partage
          image="/images/mada/zebus-baobabs.jpg"
          imageAlt="Zébus et habitants sur la piste bordée de baobabs"
          legende="Sur la piste des baobabs."
          cadrage="object-[50%_70%]"
        >
          <SectionIntro
            surtitre="Pourquoi nous"
            titre={
              <>
                Une manière de travailler <span className="accent">simple et humaine</span>
              </>
            }
            texte="Chaque demande est unique. Nous prenons le temps de comprendre votre contexte avant d'agir."
          />
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2" data-revele-enfants>
            {atouts.map((atout) => (
              <li key={atout.titre} className="group">
                <Pastille icone={atout.icone} />
                <h3 className="mt-5 text-xl">{atout.titre}</h3>
                <p className="mt-2 text-encre/75">{atout.texte}</p>
              </li>
            ))}
          </ul>
        </Partage>
      </Section>

      <Section>
        <SectionIntro
          surtitre="Notre méthode"
          titre={
            <>
              Du besoin à la solution, <span className="accent">en trois temps</span>
            </>
          }
          texte="Une démarche identique pour chacun de nos services, pour que vous sachiez toujours où en est votre demande."
        />
        <Etapes />
        <div
          className="bloc mt-4 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
          data-revele
        >
          <p className="font-titre text-xl font-bold md:text-2xl">
            L&apos;étape 1 commence par un simple message.
          </p>
          <Link href="/devis" className="bouton bouton-primaire group w-fit">
            Décrire mon besoin
            <Fleche />
          </Link>
        </div>
      </Section>

      <Section>
        <SectionIntro
          surtitre="Pour qui"
          titre={
            <>
              Particuliers <span className="accent">et</span> professionnels
            </>
          }
          texte="Selon le service, nos interlocuteurs sont très différents. Notre approche, elle, reste la même : écouter, expliquer, suivre."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-revele-enfants>
          {publics.map((item) => (
            <li key={item.titre} className="bloc bloc-anime flex items-start gap-5">
              <Pastille icone={item.icone} />
              <div>
                <h3 className="text-xl">{item.titre}</h3>
                <p className="mt-1 text-encre/75">{item.texte}</p>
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
            legende="Récolte du riz, région d'Antananarivo."
            inverse
          >
            <SectionIntro
              surtitre="Sur le terrain"
              titre={
                <>
                  Des produits locaux, <span className="accent">du producteur au professionnel</span>
                </>
              }
              texte={produits.description}
            />
            <div className="mt-10">
              <ListeCoches elements={produits.prestations} colonnes />
            </div>
            <Link href="/services/produits-locaux" className="lien-fleche group mt-10">
              Découvrir ce service
              <Fleche />
            </Link>
          </Partage>
        </Section>
      ) : null}

      <Section>
        <SectionIntro
          surtitre="Questions fréquentes"
          titre={
            <>
              Vous vous posez <span className="accent">des questions ?</span>
            </>
          }
          texte="Les réponses aux questions que l'on nous pose le plus souvent."
          action={{ href: "/contact", label: "Toutes les questions" }}
        />
        <div className="mt-14 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Faq elements={questions.slice(0, 4)} />
          <CarteContact />
        </div>
      </Section>
    </>
  );
}
