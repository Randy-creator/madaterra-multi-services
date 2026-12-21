import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { BlocAction, SectionIntro } from "@/components/Decorations";
import { ReseauMadagascar } from "@/components/Illustrations";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez MADATERRA, société basée à Ambohimangakely, Antananarivo, réunissant immobilier, assistance administrative, transport et produits locaux.",
};

const engagements = [
  {
    titre: "Une présence locale",
    texte: "Basés à Ambohimangakely, nous connaissons le terrain et ses acteurs.",
  },
  {
    titre: "Des échanges clairs",
    texte: "Nous expliquons les étapes, les délais et les informations nécessaires.",
  },
  {
    titre: "Des circuits courts",
    texte: "Nous valorisons la collecte et la distribution de produits locaux.",
  },
];

export default function AProposPage() {
  return (
    <>
      <section className="py-20 md:py-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
          <div className="animate-glisser-droite">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-foret">
              À propos
            </p>
            <h1 className="text-5xl md:text-7xl">
              Une entreprise locale, plusieurs savoir-faire
            </h1>
            <div className="mt-6 max-w-xl space-y-4 text-xl text-encre/85">
              <p>
                MADATERRA IMMO SERVICE &amp; TRANSPORT est une société à
                responsabilité limitée établie à Ambohimangakely, Antananarivo.
              </p>
              <p>
                Elle réunit quatre métiers : l&apos;immobilier, l&apos;assistance
                administrative, le transport et la commercialisation de produits
                locaux, à Madagascar et à l&apos;étranger.
              </p>
            </div>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-argile px-7 py-3.5 font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90"
            >
              Nous écrire
              <ArrowUpRight
                strokeWidth={1.5}
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="animate-glisser-gauche">
            <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] bg-sauge-pale">
              <Image
                src="/images/hero2.jpg"
                alt="Paysage malgache sous une lumière chaude"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sauge py-20 md:py-32">
        <div className="container-site">
          <SectionIntro
            surtitre="Nos engagements"
            titre="Une manière de travailler"
            texte="Des principes simples qui guident nos missions au quotidien."
            centre
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {engagements.map((item, index) => (
              <div
                key={item.titre}
                className={`animate-monter ${["delay-100", "delay-200", "delay-300"][index]} rounded-2xl bg-ivoire p-7`}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sauge-pale font-titre font-bold text-foret">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-xl">{item.titre}</h3>
                <p className="mt-2 text-encre/85">{item.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="animate-glisser-droite rounded-[2rem] bg-sauge-pale p-6 text-foret">
            <ReseauMadagascar className="h-full w-full" />
          </div>
          <div className="animate-zoom">
            <SectionIntro
              surtitre="Notre ancrage"
              titre="La terre, les maisons et les produits d'ici"
              texte="Notre nom résume notre attachement : Madagascar, ses biens, ses démarches et ce qu'elle produit."
            />
            <div className="mt-8 space-y-4">
              {[
                "Une lecture locale des besoins et des contextes",
                "Des relations de proximité avec nos interlocuteurs",
                "Une attention particulière aux produits et savoir-faire d'ici",
              ].map((point) => (
                <div key={point} className="flex gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-sauge-pale text-foret">
                    <Check strokeWidth={1.5} aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-encre/85">{point}</span>
                </div>
              ))}
            </div>
            <Link
              href="/services"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-foret px-7 py-3.5 font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90"
            >
              Voir nos services
              <ArrowUpRight
                strokeWidth={1.5}
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      <BlocAction
        titre="Faisons connaissance"
        texte="Présentez-nous votre projet. Nous vous répondons avec des informations adaptées à votre situation."
      >
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-xl bg-argile px-7 py-3.5 font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90"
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
