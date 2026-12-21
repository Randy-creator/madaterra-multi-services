import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import CarteService from "@/components/CarteService";
import { BlocAction, Feuille } from "@/components/Decorations";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Découvrez les services MADATERRA : immobilier, assistance administrative, transport et produits locaux.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative mx-auto max-w-6xl overflow-hidden px-5 py-14 md:px-8 md:py-20">
        <Feuille className="flottement pointer-events-none absolute -top-16 -right-16 h-72 w-72 text-foret" />
        <p className="relative mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-foret">
          Nos expertises
        </p>
        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl">Nos services</h1>
            <p className="mt-5 text-lg text-encre/85">
              Quatre domaines d&apos;accompagnement pour répondre aux besoins
              des particuliers et des professionnels.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-sauge-pale bg-ivoire px-4 py-2 text-sm font-medium text-foret">
            <Compass strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
            Un interlocuteur par besoin
          </span>
        </div>

        <div className="relative mt-12 grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <CarteService key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <BlocAction
        titre="Votre besoin est différent ?"
        texte="Parlons-en. Nous vous dirons si nous pouvons vous aider et quelles sont les étapes à suivre."
      >
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all hover:-translate-y-0.5 hover:opacity-90"
        >
          Nous contacter
          <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
        </Link>
      </BlocAction>
    </>
  );
}
