import type { Metadata } from "next";
import Link from "next/link";
import Etapes from "@/components/sections/Etapes";
import HeroPhoto from "@/components/sections/HeroPhoto";
import Partage from "@/components/sections/Partage";
import { Section, SectionIntro } from "@/components/sections/Section";
import Fleche from "@/components/ui/Fleche";
import ListeCoches from "@/components/ui/ListeCoches";
import Pastille from "@/components/ui/Pastille";
import { services } from "@/lib/contenu/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Découvrez les services MADATERRA : immobilier, assistance administrative, transport et produits locaux.",
};

export default function ServicesPage() {
  return (
    <>
      <HeroPhoto
        image="/images/mada/zebus-baobabs.jpg"
        imageAlt="Zébus et habitants sur la piste bordée de baobabs"
        cadrage="object-[50%_70%]"
        hauteur="min-h-[85svh]"
        ariane={[{ href: "/", label: "Accueil" }, { label: "Services" }]}
        surtitre="Nos services"
        titre="Quatre métiers, un même soin"
        texte="Quatre domaines d'accompagnement pour répondre aux besoins des particuliers et des professionnels, à Madagascar."
      >
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`#${service.slug}`}
            className="bouton bouton-contour-clair"
          >
            {service.titre}
          </Link>
        ))}
      </HeroPhoto>

      {services.map((service, index) => (
          <Section key={service.slug} id={service.slug}>
            <Partage
              image={service.image}
              imageAlt={service.imageAlt}
              cadrage={service.cadrage}
              inverse={index % 2 === 1}
            >
              <div className="flex items-center gap-4">
                <Pastille icone={service.icone} />
                <span className="numero">Service 0{index + 1}</span>
              </div>
              <h2 className="mt-6 text-3xl md:text-5xl">{service.titre}</h2>
              <p className="chapo mt-5">{service.description}</p>
              <p className="surtitre mt-4">{service.publics.join(" · ")}</p>

              <div className="mt-10">
                <ListeCoches elements={service.prestations} colonnes />
              </div>

              <div className="bloc bloc-anime mt-10">
                <p className="font-titre text-lg font-bold">Par exemple</p>
                <ul className="mt-3 space-y-2 text-encre/75">
                  {service.situations.map((situation) => (
                    <li key={situation}>— {situation}</li>
                  ))}
                </ul>
              </div>

              <Link href={`/services/${service.slug}`} className="lien-fleche group mt-10">
                En savoir plus sur ce service
                <Fleche />
              </Link>
            </Partage>
          </Section>
      ))}

      <Section>
        <SectionIntro
          surtitre="Notre méthode"
          titre="Du besoin à la solution"
          texte="Nous cadrons la demande, expliquons les étapes et suivons la mission jusqu'à son aboutissement."
        />
        <Etapes />
      </Section>
    </>
  );
}
