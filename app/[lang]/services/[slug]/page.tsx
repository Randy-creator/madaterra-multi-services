import type { Metadata } from "next";
import Link from "@/components/ui/Lien";
import { notFound } from "next/navigation";
import { ClipboardList, Info, Lightbulb } from "lucide-react";
import Etapes from "@/components/sections/Etapes";
import HeroPhoto from "@/components/sections/HeroPhoto";
import { Section, SectionIntro } from "@/components/sections/Section";
import CarteService from "@/components/services/CarteService";
import Fleche from "@/components/ui/Fleche";
import ListeCoches from "@/components/ui/ListeCoches";
import Pastille from "@/components/ui/Pastille";
import { donneesServices } from "@/lib/contenu/services";
import { getServices, getTextes, metadonnees } from "@/lib/i18n/serveur";

export function generateStaticParams() {
  return donneesServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const services = await getServices();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {};
  }

  return metadonnees(`/services/${slug}`, {
    titre: service.titre,
    description: service.resume,
  });
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { slug } = await params;
  const services = await getServices();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const t = await getTextes();
  const index = services.findIndex((item) => item.slug === service.slug);
  const autres = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <HeroPhoto
        image={service.image}
        imageAlt={service.imageAlt}
        cadrage={service.cadrage}
        hauteur="min-h-[85svh]"
        ariane={[
          { href: "/", label: t.navigation.accueil },
          { href: "/services", label: t.navigation.services },
          { label: service.titre },
        ]}
        surtitre={`${t.pageServices.numero} 0${index + 1}`}
        titre={service.titre}
        texte={service.description}
      >
        <Link href={`/devis#service=${service.slug}`} className="bouton bouton-primaire group">
          {t.actions.demanderDevis}
          <Fleche />
        </Link>
        <Link href="/services" className="bouton bouton-contour-clair">
          {t.actions.tousLesServices}
        </Link>
      </HeroPhoto>

      <Section>
        <SectionIntro
          surtitre={t.pageService.prestations.surtitre}
          titre={t.pageService.prestations.titre}
          texte={`${t.pageService.pour}${t.communs.deuxPoints}${service.publics.join(", ").toLowerCase()}.`}
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-revele-enfants>
          {service.prestations.map((prestation, position) => (
            <li key={prestation} className="bloc bloc-anime">
              <span className="numero">0{position + 1}</span>
              <p className="mt-4 font-titre text-xl leading-snug font-bold">{prestation}</p>
            </li>
          ))}
        </ul>
        {service.note ? (
          <p className="mt-6 flex gap-3 text-sm text-encre/70">
            <Info strokeWidth={1.5} aria-hidden="true" className="h-5 w-5 flex-none text-foret" />
            {service.note}
          </p>
        ) : null}
      </Section>

      <Section>
        <div className="grid gap-4 lg:grid-cols-2" data-revele-enfants>
          <div className="bloc">
            <Pastille icone={Lightbulb} />
            <h2 className="mt-8 text-2xl md:text-3xl">{t.pageService.situations}</h2>
            <ul className="mt-6 space-y-3 text-lg text-encre/80">
              {service.situations.map((situation) => (
                <li key={situation}>— {situation}</li>
              ))}
            </ul>
          </div>
          <div className="bloc">
            <Pastille icone={ClipboardList} />
            <h2 className="mt-8 text-2xl md:text-3xl">{t.pageService.preparer}</h2>
            <div className="mt-6">
              <ListeCoches elements={service.preparer} />
            </div>
            <Link href={`/devis#service=${service.slug}`} className="bouton bouton-primaire mt-8">
              {t.actions.decrireBesoin}
            </Link>
          </div>
        </div>
      </Section>

      <Section>
        <SectionIntro
          surtitre={t.pageService.methode.surtitre}
          titre={t.pageService.methode.titre}
        />
        <Etapes />
      </Section>

      <Section>
        <SectionIntro
          surtitre={t.pageService.autres.surtitre}
          titre={t.pageService.autres.titre}
          action={{ href: "/services", label: t.actions.tousLesServices }}
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {autres.map((item) => (
            <CarteService key={item.slug} service={item} index={services.indexOf(item)} />
          ))}
        </div>
      </Section>
    </>
  );
}
