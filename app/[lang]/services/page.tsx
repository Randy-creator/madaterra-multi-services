import Link from "@/components/ui/Lien";
import Etapes from "@/components/sections/Etapes";
import HeroPhoto from "@/components/sections/HeroPhoto";
import Partage from "@/components/sections/Partage";
import { Section, SectionIntro } from "@/components/sections/Section";
import Fleche from "@/components/ui/Fleche";
import ListeCoches from "@/components/ui/ListeCoches";
import Pastille from "@/components/ui/Pastille";
import { photo } from "@/lib/contenu/services";
import { getServices, getTextes, metadonnees } from "@/lib/i18n/serveur";

export async function generateMetadata() {
  const t = await getTextes();
  return metadonnees("/services", {
    titre: t.navigation.services,
    description: t.pageServices.description,
  });
}

export default async function ServicesPage() {
  const t = await getTextes();
  const services = await getServices();

  return (
    <>
      <HeroPhoto
        image={photo("zebus-baobabs")}
        imageAlt={t.images["zebus-baobabs"]}
        cadrage="object-[50%_70%]"
        hauteur="min-h-[85svh]"
        ariane={[{ href: "/", label: t.navigation.accueil }, { label: t.navigation.services }]}
        surtitre={t.pageServices.surtitre}
        titre={t.pageServices.titre}
        texte={t.pageServices.texte}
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
                <span className="numero">{t.pageServices.numero} 0{index + 1}</span>
              </div>
              <h2 className="mt-6 text-3xl md:text-5xl">{service.titre}</h2>
              <p className="chapo mt-5">{service.description}</p>
              <p className="surtitre mt-4">{service.publics.join(" · ")}</p>

              <div className="mt-10">
                <ListeCoches elements={service.prestations} colonnes />
              </div>

              <div className="bloc bloc-anime mt-10">
                <p className="font-titre text-lg font-bold">{t.pageServices.parExemple}</p>
                <ul className="mt-3 space-y-2 text-encre/75">
                  {service.situations.map((situation) => (
                    <li key={situation}>— {situation}</li>
                  ))}
                </ul>
              </div>

              <Link href={`/services/${service.slug}`} className="lien-fleche group mt-10">
                {t.pageServices.enSavoirPlus}
                <Fleche />
              </Link>
            </Partage>
          </Section>
      ))}

      <Section>
        <SectionIntro
          surtitre={t.pageServices.methode.surtitre}
          titre={t.pageServices.methode.titre}
          texte={t.pageServices.methode.texte}
        />
        <Etapes />
      </Section>
    </>
  );
}
