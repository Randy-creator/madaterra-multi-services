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

const ancres = [
  "Une lecture locale des besoins et des contextes",
  "Des relations de proximité avec nos interlocuteurs",
  "Une attention particulière aux produits et savoir-faire d'ici",
];

const delais = ["delay-100", "delay-200", "delay-300"];

export default function AProposPage() {
  return (
    <>
      <section className="section-site">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div className="animate-glisser-droite">
            <p className="surtitre mb-4">À propos</p>
            <h1 className="text-4xl md:text-6xl">
              Une entreprise locale, plusieurs savoir-faire
            </h1>
            <div className="mt-6 max-w-xl space-y-4 text-lg text-encre/85">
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
            <Link href="/contact" className="bouton bouton-primaire group mt-8">
              Nous écrire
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

      <section className="surface-pointillee section-site bg-sauge">
        <div className="container-site">
          <SectionIntro
            surtitre="Nos engagements"
            titre="Une manière de travailler"
            texte="Des principes simples qui guident nos missions au quotidien."
            centre
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {engagements.map((item, index) => (
              <div key={item.titre} className={`carte animate-monter ${delais[index]} gap-4 p-6`}>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sauge-pale font-titre font-bold text-foret">
                  {index + 1}
                </span>
                <h3 className="text-xl">{item.titre}</h3>
                <p className="text-encre/85">{item.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-site">
        <div className="container-site">
          <div className="panneau grid items-center gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-10">
            <div className="carte-interne relative aspect-[4/3] animate-glisser-droite p-6 text-foret">
              <div className="surface-pointillee absolute inset-0 opacity-40" aria-hidden="true" />
              <ReseauMadagascar className="relative h-full w-full" />
            </div>
            <div className="animate-zoom">
              <SectionIntro
                surtitre="Notre ancrage"
                titre="La terre, les maisons et les produits d'ici"
                texte="Notre nom résume notre attachement : Madagascar, ses biens, ses démarches et ce qu'elle produit."
              />
              <ul className="liste-points mt-8">
                {ancres.map((point) => (
                  <li key={point} className="point">
                    <span className="point-puce">
                      <Check strokeWidth={1.5} aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link href="/services" className="bouton bouton-foret group mt-8">
                Voir nos services
                <ArrowUpRight
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BlocAction
        titre="Faisons connaissance"
        texte="Présentez-nous votre projet. Nous vous répondons avec des informations adaptées à votre situation."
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
