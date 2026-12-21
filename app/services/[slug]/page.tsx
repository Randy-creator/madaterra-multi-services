import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { Feuille, SectionIntro } from "@/components/Decorations";
import CarteService from "@/components/CarteService";
import { getServiceBySlug, services } from "@/lib/services";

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

  const Icone = service.icone;
  const autres = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="relative mx-auto max-w-6xl overflow-hidden px-5 py-14 md:px-8 md:py-20">
        <Feuille className="flottement-lent pointer-events-none absolute -top-24 right-1/3 h-64 w-64 text-foret" />

        <div className="relative grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-sauge-pale bg-ivoire px-4 py-2 text-sm font-medium text-foret transition-colors hover:bg-sauge-pale"
            >
              <Icone strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
              Tous les services
            </Link>

            <h1 className="mt-6 text-4xl md:text-6xl">{service.titre}</h1>
            <p className="mt-5 max-w-xl text-lg text-encre/85">{service.resume}</p>

            <h2 className="mt-10 text-xl">Ce que nous prenons en charge</h2>
            <ul className="mt-5 space-y-3">
              {service.prestations.map((prestation) => (
                <li key={prestation} className="flex gap-3">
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
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
            >
              Demander un devis
              <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative">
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
          </div>
        </div>
      </section>

      <section className="bg-sauge px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            surtitre="Poursuivre la découverte"
            titre="Nos autres services"
            texte="D'autres métiers complémentaires pour vos projets et vos activités."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {autres.map((item) => (
              <CarteService key={item.slug} service={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
