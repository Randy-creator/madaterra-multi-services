import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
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

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
      <div>
        <p className="mb-4 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-foret">
          <Icone strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
          Service
        </p>
        <h1 className="text-4xl md:text-5xl">{service.titre}</h1>
        <p className="mt-4 max-w-md text-lg text-encre/85">{service.resume}</p>

        <ul className="mt-8 space-y-3">
          {service.prestations.map((prestation) => (
            <li key={prestation} className="flex gap-3">
              <span
                className="mt-2 h-2 w-2 flex-none rounded-full bg-foret"
                aria-hidden="true"
              />
              <span>{prestation}</span>
            </li>
          ))}
        </ul>

        {service.note ? (
          <p className="mt-6 rounded-2xl border border-sauge-pale bg-ivoire p-4 text-sm text-encre/85">
            {service.note}
          </p>
        ) : null}

        <Link
          href="/contact"
          className="mt-8 inline-flex rounded-xl bg-argile px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
        >
          Demander un devis
        </Link>
      </div>

      <div className="blob relative aspect-square bg-sauge-pale">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
