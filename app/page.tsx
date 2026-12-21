import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Handshake,
  MapPin,
  PackageCheck,
  Route,
} from "lucide-react";
import CarteService from "@/components/CarteService";
import {
  BlocAction,
  Feuille,
  SectionIntro,
  Spirale,
} from "@/components/Decorations";
import { services } from "@/lib/services";

const atouts = [
  {
    icon: MapPin,
    titre: "Ancrés à Madagascar",
    texte: "Une connaissance du terrain et des réalités locales.",
  },
  {
    icon: Building2,
    titre: "Quatre métiers complémentaires",
    texte: "Immobilier, démarches, transport et produits réunis au même endroit.",
  },
  {
    icon: Route,
    titre: "Un suivi de bout en bout",
    texte: "De la première demande jusqu'à la livraison ou la signature.",
  },
  {
    icon: Handshake,
    titre: "Un accompagnement de proximité",
    texte: "Des échanges clairs avec des interlocuteurs accessibles.",
  },
];

export default function Accueil() {
  return (
    <>
      <section className="relative mx-auto flex min-h-[calc(100svh-8rem)] max-w-6xl items-center overflow-hidden px-5 py-12 md:px-8 md:py-20">
        <Spirale className="flottement-lent pointer-events-none absolute -top-20 -left-24 h-80 w-80 text-foret" />
        <Feuille className="flottement pointer-events-none absolute right-4 bottom-0 h-64 w-64 text-foret" />

        <div className="relative grid w-full animate-monter items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-sauge-pale bg-ivoire px-4 py-2 text-sm font-medium text-foret">
              <span className="h-2 w-2 rounded-full bg-argile" aria-hidden="true" />
              À Antananarivo et au-delà
            </p>
            <h1 className="max-w-2xl text-4xl leading-[1.05] md:text-6xl">
              Vos biens, vos démarches et vos produits, bien accompagnés
            </h1>
            <p className="mt-6 max-w-md text-lg text-encre/85">
              Immobilier, assistance administrative, transport et produits
              locaux à Madagascar.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3.5 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
              >
                Voir nos services
                <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-5 w-5" />
              </Link>
              <Link
                href="/a-propos"
                className="inline-flex items-center gap-2 rounded-xl border border-foret px-6 py-3.5 font-medium text-foret transition-colors hover:bg-sauge-pale"
              >
                Qui sommes-nous ?
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="blob relative aspect-[4/3] bg-sauge-pale">
              <Image
                src="/images/hero.jpg"
                alt="Paysage verdoyant des hautes terres de Madagascar"
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="flottement absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl border border-sauge-pale bg-ivoire px-5 py-4 shadow-md md:-left-10">
              <span className="inline-flex rounded-full bg-sauge-pale p-2.5 text-foret">
                <PackageCheck strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="text-sm font-medium">
                Du besoin à la solution
              </span>
            </div>
          </div>
        </div>
      </section>

      <svg
        viewBox="0 0 1200 90"
        preserveAspectRatio="none"
        className="animate-apparaitre block h-16 w-full fill-sauge"
        aria-hidden="true"
      >
        <path d="M0 70C200-20 420 40 640 60S1020 90 1200 20V90H0Z" />
      </svg>

      <section className="bg-sauge px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionIntro
              surtitre="Nos expertises"
              titre="Quatre services, une seule équipe"
              texte="Chaque demande est unique. Nous prenons le temps de comprendre votre contexte avant d'agir."
            />
            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 text-foret underline-offset-4 transition-all hover:underline"
            >
              Tout voir
              <ArrowRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <CarteService key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <SectionIntro
          surtitre="Notre approche"
          titre="Ce qui guide chaque mission"
          texte="Des engagements simples, concrets et adaptés à la réalité du terrain."
          align="centre"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {atouts.map((item) => {
            const Icone = item.icon;
            return (
              <div
                key={item.titre}
                className="group rounded-2xl border border-sauge-pale bg-ivoire p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foret"
              >
                <span className="inline-flex rounded-full bg-sauge-pale p-3 text-foret transition-transform duration-300 group-hover:scale-110">
                  <Icone strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl">{item.titre}</h3>
                <p className="mt-2 text-encre/85">{item.texte}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-sauge px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-[2rem] bg-ivoire p-6 md:grid-cols-2 md:gap-14 md:p-12">
          <div className="relative order-2 md:order-1">
            <SectionIntro
              surtitre="Sur le terrain"
              titre="Des produits locaux, du producteur au professionnel"
              texte="Nous collectons, stockons et distribuons des produits agricoles et artisanaux pour les entreprises, restaurants et supermarchés."
            />
            <Link
              href="/services/produits-locaux"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-foret px-6 py-3 font-medium text-white transition-all hover:-translate-y-0.5 hover:opacity-90"
            >
              Découvrir ce service
              <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="arch relative order-1 aspect-[4/5] bg-sauge-pale md:order-2">
            <Image
              src="/images/marche.jpg"
              alt="Étal de produits frais sur un marché local"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </section>

      <BlocAction
        titre="Parlons de votre besoin"
        texte="Décrivez-nous votre projet. Nous revenons vers vous avec des pistes concrètes."
      >
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
        >
          Nous écrire
          <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
        </Link>
      </BlocAction>
    </>
  );
}
