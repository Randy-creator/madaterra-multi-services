import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import CarteService from "@/components/CarteService";
import { BlocAction, SectionIntro } from "@/components/Decorations";
import {
  DossiersNumeriques,
  ImmobilierConnecte,
  LogistiqueRoute,
  ProduitsReseau,
} from "@/components/Illustrations";
import { getServiceBySlug, services } from "@/lib/services";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const illustrations: Record<string, typeof ImmobilierConnecte> = {
  immobilier: ImmobilierConnecte,
  "assistance-administrative": DossiersNumeriques,
  "transport-logistique": LogistiqueRoute,
  "produits-locaux": ProduitsReseau,
};

const delais = ["delay-100", "delay-200", "delay-300", "delay-400", "delay-500"];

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

  const Illustration = illustrations[service.slug] ?? ImmobilierConnecte;
  const Icone = service.icone;
  const autres = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="section-site">
        <div className="container-site">
          <Link href="/services" className="etiquette group">
            <Icone strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              Tous les services
            </span>
          </Link>

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div className="animate-glisser-droite">
              <h1 className="text-4xl md:text-6xl">{service.titre}</h1>
              <p className="mt-6 max-w-xl text-lg text-encre/85">{service.resume}</p>

              <div className="carte carte-horizontal mt-8 gap-5 p-5">
                <span className="carte-interne flex h-24 w-24 flex-none items-center justify-center p-3 text-foret">
                  <Illustration className="h-full w-full" />
                </span>
                <p className="text-sm text-encre/85">
                  Une approche locale, claire et adaptée à votre réalité.
                </p>
              </div>

              <h2 className="mt-10 text-xl">Ce que nous prenons en charge</h2>
              <ul className="carte mt-5 divide-y divide-sauge-pale p-2">
                {service.prestations.map((prestation, index) => (
                  <li
                    key={prestation}
                    className={`animate-monter ${delais[index] ?? ""} flex items-center gap-3 px-4 py-3`}
                  >
                    <span className="point-puce">
                      <Check strokeWidth={1.5} aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-encre/90">{prestation}</span>
                  </li>
                ))}
              </ul>

              {service.note ? (
                <p className="carte-interne mt-6 p-4 text-sm text-encre/85">
                  {service.note}
                </p>
              ) : null}

              <Link href="/contact" className="bouton bouton-primaire group mt-8">
                Demander un devis
                <ArrowUpRight
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="animate-glisser-gauche">
              <div className="arch relative aspect-[4/5] bg-sauge-pale shadow-sm">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-pointillee section-site bg-sauge">
        <div className="container-site">
          <SectionIntro
            surtitre="Poursuivre la découverte"
            titre="Nos autres services"
            texte="D'autres métiers complémentaires pour vos projets et vos activités."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {autres.map((item, index) => (
              <div key={item.slug} className={`animate-monter ${delais[index]}`}>
                <CarteService service={item} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <BlocAction
        titre="Parlons de votre projet"
        texte="Décrivez votre besoin. Nous revenons vers vous avec des pistes concrètes."
      >
        <Link href="/contact" className="bouton bouton-clair group">
          Nous contacter
          <ArrowUpRight
            strokeWidth={1.5}
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
          />
        </Link>
      </BlocAction>
    </>
  );
}
