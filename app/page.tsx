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
import { Baobab, Camion, CarteMadagascar, Vanille } from "@/components/Illustrations";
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

const parcours = [
  {
    titre: "Vous nous écrivez",
    texte: "Un message, un appel : votre besoin est enregistré.",
  },
  {
    titre: "Nous échangeons",
    texte: "Nous précisons le contexte, les délais et les étapes.",
  },
  {
    titre: "Nous agissons",
    texte: "La mission est menée avec un suivi à chaque étape.",
  },
];

const delais = ["delay-100", "delay-200", "delay-300", "delay-400", "delay-500"];

const images = [
  { src: "/images/baobab.jpg", alt: "Baobab dans un paysage malgache", titre: "Le paysage" },
  { src: "/images/vanille.jpg", alt: "Gousses de vanille locale", titre: "Les produits" },
  { src: "/images/artisanat.jpg", alt: "Savoir-faire artisanal malgache", titre: "Le savoir-faire" },
];

export default function Accueil() {
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-8rem)] w-full items-center overflow-hidden px-5 py-12 md:px-8 md:py-20">
        <Spirale className="flottement-lent pointer-events-none absolute -top-28 -left-28 h-[30rem] w-[30rem] text-foret" />
        <Feuille className="flottement pointer-events-none absolute right-4 bottom-0 h-72 w-72 text-foret" />
        <CarteMadagascar className="animate-glisser-droite pointer-events-none absolute top-8 right-2 h-72 text-foret opacity-30 md:h-[26rem]" />

        <div className="relative grid w-full animate-monter items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-sauge-pale bg-ivoire px-4 py-2 text-sm font-medium text-foret">
              <span className="h-2 w-2 rounded-full bg-argile" aria-hidden="true" />
              Madagascar · Antananarivo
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
                className="inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3.5 font-medium text-white transition-all duration-500 hover:-translate-y-1 hover:opacity-90"
              >
                Voir nos services
                <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/a-propos"
                className="inline-flex items-center gap-2 rounded-xl border border-foret px-6 py-3.5 font-medium text-foret transition-all duration-500 hover:-translate-y-1 hover:bg-sauge-pale"
              >
                Qui sommes-nous ?
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl">
            <div className="blob relative aspect-[4/3] bg-sauge-pale">
              <Image
                src="/images/hero.jpg"
                alt="Paysage verdoyant des hautes terres de Madagascar"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="flottement absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl border border-sauge-pale bg-ivoire px-5 py-4 shadow-md md:-left-10">
              <span className="inline-flex rounded-full bg-sauge-pale p-2.5 text-foret">
                <PackageCheck strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="text-sm font-medium">Du besoin à la solution</span>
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

      <section className="w-full bg-sauge px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto w-full max-w-[90rem]">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionIntro
              surtitre="Nos expertises"
              titre="Quatre services, une seule équipe"
              texte="Chaque demande est unique. Nous prenons le temps de comprendre votre contexte avant d'agir."
            />
            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-2 text-foret underline-offset-4 transition-all hover:underline"
            >
              Tout voir
              <ArrowRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div
                key={service.slug}
                className={`animate-monter ${delais[index]}`}
              >
                <CarteService service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto w-full max-w-[90rem]">
          <SectionIntro
            surtitre="Notre approche"
            titre="Ce qui guide chaque mission"
            texte="Des engagements simples, concrets et adaptés à la réalité du terrain."
            align="centre"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {atouts.map((item, index) => {
              const Icone = item.icon;
              return (
                <div
                  key={item.titre}
                  className={`animate-monter delay-${(index + 1) * 100} group rounded-2xl border border-sauge-pale bg-ivoire p-6 transition-all duration-500 hover:-translate-y-2 hover:border-foret`}
                >
                  <span className="inline-flex rounded-full bg-sauge-pale p-3 text-foret transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Icone strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl">{item.titre}</h3>
                  <p className="mt-2 text-encre/85">{item.texte}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full bg-sauge px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto grid w-full max-w-[90rem] items-center gap-10 rounded-[2rem] bg-ivoire p-6 md:grid-cols-2 md:gap-14 md:p-12">
          <div className="relative order-2 md:order-1">
            <SectionIntro
              surtitre="Sur le terrain"
              titre="Des produits locaux, du producteur au professionnel"
              texte="Nous collectons, stockons et distribuons des produits agricoles et artisanaux pour les entreprises, restaurants et supermarchés."
            />
            <div className="mt-8 grid grid-cols-3 gap-4 text-foret">
              <Baobab className="flottement h-24 w-full" />
              <Vanille className="flottement-lent h-24 w-full" />
              <Camion className="flottement h-24 w-full" />
            </div>
            <Link
              href="/services/produits-locaux"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-foret px-6 py-3 font-medium text-white transition-all duration-500 hover:-translate-y-1 hover:opacity-90"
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

      <section className="w-full px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto w-full max-w-[90rem]">
          <SectionIntro
            surtitre="Comment ça se passe"
            titre="Un parcours simple, à chaque étape"
            texte="Nous gardons le contact et avançons ensemble, du premier échange à la concrétisation."
            align="centre"
          />
          <div className="relative mt-12 grid gap-6 md:grid-cols-3">
            <div className="pointer-events-none absolute top-14 right-1/6 left-1/6 hidden h-px bg-sauge-pale md:block" aria-hidden="true" />
            {parcours.map((etape, index) => (
              <div
                key={etape.titre}
                className={`animate-monter delay-${(index + 1) * 150} relative rounded-2xl border border-sauge-pale bg-ivoire p-7 transition-all duration-500 hover:-translate-y-2`}
              >
                <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-foret font-titre text-lg font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-xl">{etape.titre}</h3>
                <p className="mt-2 text-encre/85">{etape.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-sauge px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto w-full max-w-[90rem]">
          <SectionIntro
            surtitre="Madagascar, ici et maintenant"
            titre="Des lieux et des visages qui nous inspirent"
            texte="Le paysage, les produits et le savoir-faire local sont au cœur de notre travail."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {images.map((image, index) => (
              <figure
                key={image.src}
                className={`animate-zoom delay-${(index + 1) * 100} relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sauge-pale`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-foret/90 px-5 py-3 font-titre text-lg font-bold text-white">
                  {image.titre}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <BlocAction
        titre="Parlons de votre besoin"
        texte="Décrivez-nous votre projet. Nous revenons vers vous avec des pistes concrètes."
      >
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all duration-500 hover:-translate-y-1 hover:opacity-90"
        >
          Nous écrire
          <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
        </Link>
      </BlocAction>
    </>
  );
}
