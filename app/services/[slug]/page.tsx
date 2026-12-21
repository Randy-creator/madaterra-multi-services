import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import CarteService from "@/components/CarteService";
import { Feuille, SectionIntro, Spirale } from "@/components/Decorations";
import {
  Baobab,
  Camion,
  CarteMadagascar,
  Maison,
  Vanille,
} from "@/components/Illustrations";
import { getServiceBySlug, services } from "@/lib/services";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const illustrations: Record<string, typeof Maison> = {
  immobilier: Maison,
  "assistance-administrative": CarteMadagascar,
  "transport-logistique": Camion,
  "produits-locaux": Vanille,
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

  const Icone = service.icone;
  const Illustration = illustrations[service.slug] ?? Maison;
  const autres = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="relative w-full overflow-hidden px-5 py-14 md:px-8 md:py-20">
        <Spirale className="flottement-lent pointer-events-none absolute -top-28 left-1/3 h-80 w-80 text-foret" />
        <Feuille className="flottement pointer-events-none absolute -right-16 bottom-0 h-72 w-72 text-foret" />

        <div className="relative mx-auto grid w-full max-w-[90rem] items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="animate-glisser-droite">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-sauge-pale bg-ivoire px-4 py-2 text-sm font-medium text-foret transition-all duration-500 hover:-translate-x-1 hover:bg-sauge-pale"
            >
              <Icone strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
              Tous les services
            </Link>

            <h1 className="mt-6 text-4xl md:text-6xl">{service.titre}</h1>
            <p className="mt-5 max-w-xl text-lg text-encre/85">{service.resume}</p>

            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-sauge-pale bg-ivoire px-5 py-4">
              <Illustration className="flottement h-20 w-20 flex-none text-foret" />
              <p className="text-sm text-encre/85">
                Une approche malgache, de proximité et adaptée à votre contexte.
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
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all duration-500 hover:-translate-y-1 hover:opacity-90"
            >
              Demander un devis
              <ArrowUpRight
                strokeWidth={1.5}
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          <div className="relative animate-glisser-gauche">
            <div className="blob-soft relative aspect-[4/5] bg-sauge-pale">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="flottement absolute -bottom-5 -left-4 rounded-2xl border border-sauge-pale bg-ivoire px-5 py-4 shadow-md">
              <p className="text-sm font-medium text-foret">MADATERRA</p>
              <p className="text-sm text-encre/85">Sur le terrain, à vos côtés</p>
            </div>
            <Baobab className="flottement-lent pointer-events-none absolute -top-10 -right-6 h-32 w-32 text-foret opacity-40" />
          </div>
        </div>
      </section>

      <section className="w-full bg-sauge px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto w-full max-w-[90rem]">
          <SectionIntro
            surtitre="Poursuivre la découverte"
            titre="Nos autres services"
            texte="D'autres métiers complémentaires pour vos projets et vos activités."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {autres.map((item, index) => (
              <div
                key={item.slug}
                className={`animate-monter ${["delay-100", "delay-200", "delay-300"][index]}`}
              >
                <CarteService service={item} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
