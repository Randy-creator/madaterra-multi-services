import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, HeartHandshake, Leaf, MapPinned } from "lucide-react";
import { BlocAction, Feuille, SectionIntro, Spirale } from "@/components/Decorations";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez MADATERRA, société basée à Ambohimangakely, Antananarivo, réunissant immobilier, assistance administrative, transport et produits locaux.",
};

const engagements = [
  {
    icon: MapPinned,
    titre: "Une présence locale",
    texte: "Basés à Ambohimangakely, nous connaissons le terrain et ses acteurs.",
  },
  {
    icon: HeartHandshake,
    titre: "Des échanges clairs",
    texte: "Nous expliquons les étapes, les délais et les informations nécessaires.",
  },
  {
    icon: Leaf,
    titre: "Des circuits courts",
    texte: "Nous valorisons la collecte et la distribution de produits locaux.",
  },
];

export default function AProposPage() {
  return (
    <>
      <section className="relative mx-auto max-w-6xl overflow-hidden px-5 py-14 md:px-8 md:py-20">
        <Spirale className="flottement-lent pointer-events-none absolute -top-24 -left-24 h-80 w-80 text-foret" />
        <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-foret">
              À propos
            </p>
            <h1 className="text-4xl md:text-6xl">Une entreprise locale, plusieurs savoir-faire</h1>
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
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
            >
              Nous écrire
              <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="arch relative aspect-[4/5] bg-sauge-pale">
              <Image
                src="/images/equipe.jpg"
                alt="Collaborateurs échangeant autour d'un projet"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="flottement absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl border border-sauge-pale bg-ivoire px-5 py-4 shadow-md">
              <span className="inline-flex rounded-full bg-sauge-pale p-2.5 text-foret">
                <Compass strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="text-sm font-medium">Quatre métiers, une équipe</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sauge px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            surtitre="Nos engagements"
            titre="Une manière de travailler"
            texte="Des principes simples qui guident nos missions au quotidien."
            align="centre"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {engagements.map((item) => {
              const Icone = item.icon;
              return (
                <div
                  key={item.titre}
                  className="group relative overflow-hidden rounded-2xl border border-sauge-pale bg-ivoire p-7 transition-all duration-300 hover:-translate-y-1 hover:border-foret"
                >
                  <Feuille className="pointer-events-none absolute -right-8 -bottom-12 h-40 w-40 text-foret opacity-20 transition-transform duration-500 group-hover:scale-110" />
                  <span className="relative inline-flex rounded-full bg-sauge-pale p-3 text-foret">
                    <Icone strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="relative mt-5 text-xl">{item.titre}</h3>
                  <p className="relative mt-2 text-encre/85">{item.texte}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <div className="grid items-center gap-10 rounded-[2rem] border border-sauge-pale bg-ivoire p-6 md:grid-cols-2 md:p-12">
          <div className="blob-soft relative order-2 aspect-square bg-sauge-pale md:order-1">
            <Image
              src="/images/nature.jpg"
              alt="Paysage naturel de Madagascar"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="order-1 md:order-2">
            <SectionIntro
              surtitre="Notre ancrage"
              titre="La terre, les maisons et les produits d'ici"
              texte="Notre nom résume notre attachement : Madagascar, ses biens, ses démarches et ce qu'elle produit."
            />
            <Link
              href="/services"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-foret px-6 py-3 font-medium text-white transition-all hover:-translate-y-0.5 hover:opacity-90"
            >
              Voir nos services
              <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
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
          className="inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all hover:-translate-y-0.5 hover:opacity-90"
        >
          Nous contacter
          <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
        </Link>
      </BlocAction>
    </>
  );
}
