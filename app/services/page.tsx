import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import CarteService from "@/components/CarteService";
import { BlocAction, Feuille, Spirale } from "@/components/Decorations";
import { Baobab, CarteMadagascar } from "@/components/Illustrations";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Découvrez les services MADATERRA : immobilier, assistance administrative, transport et produits locaux.",
};

const delais = ["delay-100", "delay-200", "delay-300", "delay-400"];

export default function ServicesPage() {
  return (
    <>
      <section className="relative w-full overflow-hidden px-5 py-14 md:px-8 md:py-20">
        <Spirale className="flottement-lent pointer-events-none absolute -top-28 -right-16 h-80 w-80 text-foret" />
        <Feuille className="flottement pointer-events-none absolute -bottom-20 right-1/4 h-64 w-64 text-foret" />
        <CarteMadagascar className="pointer-events-none absolute top-6 right-6 hidden h-80 text-foret opacity-20 lg:block" />

        <div className="relative mx-auto w-full max-w-[90rem]">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-foret">
            Nos expertises
          </p>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl animate-glisser-droite">
              <h1 className="text-4xl md:text-6xl">Nos services</h1>
              <p className="mt-5 text-lg text-encre/85">
                Quatre domaines d&apos;accompagnement pour répondre aux besoins
                des particuliers et des professionnels.
              </p>
            </div>
            <span className="inline-flex w-fit animate-glisser-gauche items-center gap-2 rounded-full border border-sauge-pale bg-ivoire px-4 py-2 text-sm font-medium text-foret">
              <Compass strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
              Un interlocuteur par besoin
            </span>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div key={service.slug} className={`animate-monter ${delais[index]}`}>
                <CarteService service={service} />
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-4 rounded-[2rem] border border-sauge-pale bg-ivoire px-6 py-5 text-foret">
            <Baobab className="flottement h-16 w-16 flex-none" />
            <p className="text-encre/85">
              Quatre métiers complémentaires, réunis pour vous éviter les
              allers-retours entre prestataires.
            </p>
          </div>
        </div>
      </section>

      <BlocAction
        titre="Votre besoin est différent ?"
        texte="Parlons-en. Nous vous dirons si nous pouvons vous aider et quelles sont les étapes à suivre."
      >
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all duration-500 hover:-translate-y-1 hover:opacity-90"
        >
          Nous contacter
          <ArrowUpRight
            strokeWidth={1.5}
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </BlocAction>
    </>
  );
}
