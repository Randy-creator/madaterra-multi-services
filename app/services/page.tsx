import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CarteService from "@/components/CarteService";
import { BlocAction, SectionIntro } from "@/components/Decorations";
import { NuageDonnees } from "@/components/Illustrations";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Découvrez les services MADATERRA : immobilier, assistance administrative, transport et produits locaux.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="py-20 md:py-32">
        <div className="container-site">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.7fr] lg:gap-24">
            <div className="animate-glisser-droite">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-foret">
                Nos expertises
              </p>
              <h1 className="text-4xl md:text-6xl">Nos services</h1>
              <p className="mt-5 max-w-xl text-lg text-encre/85">
                Quatre domaines d&apos;accompagnement pour répondre aux besoins
                des particuliers et des professionnels.
              </p>
            </div>
            <div className="animate-glisser-gauche rounded-[2rem] bg-sauge-pale p-6 text-foret">
              <NuageDonnees className="h-full w-full" />
            </div>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div
                key={service.slug}
                className={`animate-monter ${["delay-100", "delay-200", "delay-300", "delay-400"][index]}`}
              >
                <CarteService service={service} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sauge py-20 md:py-32">
        <div className="container-site">
          <SectionIntro
            surtitre="Notre méthode"
            titre="Du besoin à la solution"
            texte="Nous cadrons la demande, expliquons les étapes et suivons la mission jusqu'à son aboutissement."
            centre
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["01", "Écoute", "Nous identifions votre besoin et vos contraintes."],
              ["02", "Proposition", "Nous expliquons les étapes et les informations nécessaires."],
              ["03", "Suivi", "Nous accompagnons la mission jusqu'à la fin."],
            ].map(([numero, titre, texte], index) => (
              <div
                key={numero}
                className={`animate-monter ${["delay-100", "delay-200", "delay-300"][index]} rounded-2xl bg-ivoire p-7`}
              >
                <p className="font-titre text-2xl font-bold text-argile">{numero}</p>
                <h3 className="mt-4 text-xl">{titre}</h3>
                <p className="mt-2 text-encre/85">{texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BlocAction
        titre="Votre besoin est différent ?"
        texte="Parlons-en. Nous vous dirons si nous pouvons vous aider et quelles sont les étapes à suivre."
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
