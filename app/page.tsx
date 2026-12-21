import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import CarteService from "@/components/CarteService";
import { BlocAction, SectionIntro } from "@/components/Decorations";
import { ReseauMadagascar } from "@/components/Illustrations";
import { services } from "@/lib/services";

const points = [
  "Achat, vente et location",
  "Dossiers administratifs",
  "Transport et logistique",
  "Produits locaux",
];

export default function Accueil() {
  return (
    <>
      <section className="flex min-h-[calc(100svh-7rem)] items-center py-16 md:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div className="animate-glisser-droite">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-sauge-pale bg-ivoire px-4 py-2 text-sm font-medium text-foret">
              <MapPin strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
              Antananarivo · Madagascar
            </p>
            <h1 className="max-w-3xl text-5xl leading-[1.06] md:text-7xl">
              Vos biens, vos démarches et vos produits, bien accompagnés
            </h1>
            <p className="mt-6 max-w-xl text-lg text-encre/85">
              Immobilier, assistance administrative, transport et produits
              locaux à Madagascar.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3.5 font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90"
              >
                Voir nos services
                <ArrowUpRight
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-foret px-6 py-3.5 font-medium text-foret transition-all duration-500 hover:-translate-y-0.5 hover:bg-sauge-pale"
              >
                Nous contacter
              </Link>
            </div>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {points.map((element) => (
                <li key={element} className="flex items-center gap-3 text-sm text-encre/85">
                  <span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-sauge-pale text-foret">
                    <Check strokeWidth={1.5} aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  {element}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative animate-glisser-gauche">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sauge-pale">
              <Image
                src="/images/hero2.jpg"
                alt="Paysage et lumière chaude de Madagascar"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-6 left-6 w-56 rounded-2xl border border-sauge-pale bg-ivoire p-4 shadow-sm">
              <p className="text-sm font-medium text-foret">Fait ici, pour vous</p>
              <p className="mt-1 text-xs text-encre/75">
                Quatre métiers, une équipe locale.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-pointillee bg-sauge py-20 md:py-32">
        <div className="container-site">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionIntro
              surtitre="Nos services"
              titre="Quatre services, une seule équipe"
              texte="Chaque demande est unique. Nous prenons le temps de comprendre votre contexte avant d'agir."
            />
            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-2 font-medium text-foret underline-offset-4 hover:underline"
            >
              Tout voir
              <ArrowUpRight
                strokeWidth={1.5}
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div key={service.slug} className={`animate-monter ${["delay-100", "delay-200", "delay-300", "delay-400"][index]}`}>
                <CarteService service={service} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="animate-zoom overflow-hidden rounded-[2rem] bg-sauge-pale">
            <ReseauMadagascar className="h-full w-full p-8 text-foret" />
          </div>
          <div className="animate-glisser-droite">
            <SectionIntro
              surtitre="Notre ancrage"
              titre="Une entreprise malgache, des usages concrets"
              texte="Nous relions les personnes, les biens et les produits aux bonnes solutions, avec une connaissance du terrain et des attentes locales."
            />
            <div className="mt-8 space-y-4">
              {[
                "Un seul interlocuteur pour plusieurs besoins",
                "Des démarches expliquées simplement",
                "Un suivi à chaque étape de la mission",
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
              href="/a-propos"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-foret px-6 py-3 font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90"
            >
              Découvrir notre histoire
              <ArrowUpRight
                strokeWidth={1.5}
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-sauge py-20 md:py-32">
        <div className="container-site">
          <div className="grid items-center gap-10 rounded-[2rem] bg-ivoire p-6 md:grid-cols-2 md:gap-14 md:p-12">
            <div>
              <SectionIntro
                surtitre="Sur le terrain"
                titre="Des produits locaux, du producteur au professionnel"
                texte="Nous collectons, stockons et distribuons des produits agricoles et artisanaux pour les entreprises, restaurants et supermarchés."
              />
              <Link
                href="/services/produits-locaux"
                className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-foret px-6 py-3 font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90"
              >
                Découvrir ce service
                <ArrowUpRight
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                />
              </Link>
            </div>
            <div className="arch relative aspect-[4/5] bg-sauge-pale">
              <Image
                src="/images/produits2.jpg"
                alt="Produits frais locaux prêts à la distribution"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <BlocAction
        titre="Parlons de votre besoin"
        texte="Décrivez-nous votre projet. Nous revenons vers vous avec des pistes concrètes."
      >
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90"
        >
          Nous écrire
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
