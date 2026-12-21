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

const etapes = [
  ["01", "Écoute", "Nous identifions votre besoin et vos contraintes."],
  ["02", "Proposition", "Nous expliquons les étapes et les informations nécessaires."],
  ["03", "Suivi", "Nous accompagnons la mission jusqu'à la fin."],
];

const delais = ["delay-100", "delay-200", "delay-300", "delay-400"];

export default function ServicesPage() {
  return (
    <>
      <section className="section-site">
        <div className="container-site">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.7fr] lg:gap-14">
            <div className="animate-glisser-droite">
              <p className="surtitre mb-4">Nos expertises</p>
              <h1 className="text-4xl md:text-6xl">Nos services</h1>
              <p className="mt-6 max-w-xl text-lg text-encre/85">
                Quatre domaines d&apos;accompagnement pour répondre aux besoins
                des particuliers et des professionnels.
              </p>
            </div>
            <div className="carte-interne relative aspect-[4/3] animate-glisser-gauche p-6 text-foret">
              <div className="surface-pointillee absolute inset-0 opacity-40" aria-hidden="true" />
              <NuageDonnees className="relative h-full w-full" />
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {services.map((service, index) => (
              <div key={service.slug} className={`animate-monter ${delais[index]}`}>
                <CarteService service={service} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-pointillee section-site bg-sauge">
        <div className="container-site">
          <SectionIntro
            surtitre="Notre méthode"
            titre="Du besoin à la solution"
            texte="Nous cadrons la demande, expliquons les étapes et suivons la mission jusqu'à son aboutissement."
            centre
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {etapes.map(([numero, titre, texte], index) => (
              <div
                key={numero}
                className={`carte animate-monter ${delais[index]} gap-4 p-6`}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sauge-pale font-titre font-bold text-foret">
                  {numero}
                </span>
                <h3 className="text-xl">{titre}</h3>
                <p className="text-encre/85">{texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BlocAction
        titre="Votre besoin est différent ?"
        texte="Parlons-en. Nous vous dirons si nous pouvons vous aider et quelles sont les étapes à suivre."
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
