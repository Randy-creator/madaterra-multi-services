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
      <section className="py-20 md:py-32">
        <div className="container-site">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-sauge-pale bg-ivoire px-4 py-2 text-sm font-medium text-foret transition-all duration-500 hover:-translate-x-1 hover:bg-sauge-pale"
          >
            <Icone strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
            Tous les services
          </Link>

          <div className="mt-8 grid items-start gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
            <div className="animate-glisser-droite">
              <h1 className="text-4xl md:text-6xl">{service.titre}</h1>
              <p className="mt-5 max-w-xl text-lg text-encre/85">{service.resume}</p>

              <div className="mt-8 flex items-center gap-5 rounded-2xl border border-sauge-pale bg-ivoire p-5">
                <Illustration className="h-24 w-24 flex-none text-foret" />
                <p className="text-sm text-encre/85">
                  Une approche locale, claire et adaptée à votre réalité.
                </p>
              </div>

              <h2 className="mt-10 text-xl">Ce que nous prenons en charge</h2>
              <ul className="mt-5 space-y-3">
                {service.prestations.map((prestation, index) => (
                  <li
                    key={prestation}
                    className={`animate-monter ${["delay-100", "delay-200", "delay-300", "delay-400", "delay-500"][index] ?? ""} flex gap-3`}
                  >
                    <span className="mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-sauge-pale text-foret">
                      <Check strokeWidth={1.5} aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-encre/90">{prestation}</span>
                  </li>
                ))}
              </ul>

              {service.note ? (
                <p className="mt-7 rounded-2xl border border-sauge-pale bg-ivoire p-5 text-sm text-encre/85">
                  {service.note}
                </p>
              ) : null}

              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90"
              >
                Demander un devis
                <ArrowUpRight
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="animate-glisser-gauche">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sauge-pale">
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

      <section className="bg-sauge py-20 md:py-32">
        <div className="container-site">
          <SectionIntro
            surtitre="Poursuivre la découverte"
            titre="Nos autres services"
            texte="D'autres métiers complémentaires pour vos projets et vos activités."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {autres.map((item, index) => (
              <div
                key={item.slug}
                className={`animate-monter ${["delay-100", "delay-200", "delay-300"][index]}`}
              >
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
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90"
        >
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
