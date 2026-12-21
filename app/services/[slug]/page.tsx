import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClipboardList, Info, Lightbulb } from "lucide-react";
import Etapes from "@/components/sections/Etapes";
import HeroPhoto from "@/components/sections/HeroPhoto";
import { Section, SectionIntro } from "@/components/sections/Section";
import CarteService from "@/components/services/CarteService";
import Fleche from "@/components/ui/Fleche";
import ListeCoches from "@/components/ui/ListeCoches";
import Pastille from "@/components/ui/Pastille";
import { getServiceBySlug, services } from "@/lib/contenu/services";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {};
  }

  return {
    title: service.titre,
    description: service.resume,
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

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
          { href: "/", label: "Accueil" },
          { href: "/services", label: "Services" },
          { label: service.titre },
        ]}
        surtitre={`Service 0${index + 1}`}
        titre={service.titre}
        texte={service.description}
      >
        <Link href={`/devis#service=${service.slug}`} className="bouton bouton-primaire group">
          Demander un devis
          <Fleche />
        </Link>
        <Link href="/services" className="bouton bouton-contour-clair">
          Tous les services
        </Link>
      </HeroPhoto>

      <Section>
        <SectionIntro
          surtitre="Prestations"
          titre="Ce que nous prenons en charge"
          texte={`Pour : ${service.publics.join(", ").toLowerCase()}.`}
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
            <h2 className="mt-8 text-2xl md:text-3xl">Vous vous reconnaissez ?</h2>
            <ul className="mt-6 space-y-3 text-lg text-encre/80">
              {service.situations.map((situation) => (
                <li key={situation}>— {situation}</li>
              ))}
            </ul>
          </div>
          <div className="bloc">
            <Pastille icone={ClipboardList} />
            <h2 className="mt-8 text-2xl md:text-3xl">Pour bien préparer votre demande</h2>
            <div className="mt-6">
              <ListeCoches elements={service.preparer} />
            </div>
            <Link href={`/devis#service=${service.slug}`} className="bouton bouton-primaire mt-8">
              Décrire mon besoin
            </Link>
          </div>
        </div>
      </Section>

      <Section>
        <SectionIntro surtitre="Comment ça se passe" titre="Un accompagnement en trois temps" />
        <Etapes />
      </Section>

      <Section>
        <SectionIntro
          surtitre="Nos autres services"
          titre="Des métiers complémentaires"
          action={{ href: "/services", label: "Tous les services" }}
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
