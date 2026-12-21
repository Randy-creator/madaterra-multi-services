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

const engagements = [
  "Un seul interlocuteur pour plusieurs besoins",
  "Des démarches expliquées simplement",
  "Un suivi à chaque étape de la mission",
];

const delais = ["delay-100", "delay-200", "delay-300", "delay-400"];

export default function Accueil() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container-site grid items-center gap-12 py-16 md:grid-cols-[1.05fr_1fr] md:gap-14 md:py-24 lg:py-28">
          <div className="animate-glisser-droite">
            <p className="etiquette mb-6">
              <MapPin strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
              Antananarivo · Madagascar
            </p>
            <h1 className="max-w-2xl text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
              Vos biens, vos démarches et vos produits, bien accompagnés
            </h1>
            <p className="mt-6 max-w-xl text-lg text-encre/85">
              Immobilier, assistance administrative, transport et produits
              locaux à Madagascar.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services" className="bouton bouton-primaire group">
                Voir nos services
                <ArrowUpRight
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                />
              </Link>
              <Link href="/contact" className="bouton bouton-secondaire group">
                Nous contacter
              </Link>
            </div>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {points.map((element) => (
                <li key={element} className="point">
                  <span className="point-puce">
                    <Check strokeWidth={1.5} aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  {element}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative animate-glisser-gauche">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sauge-pale shadow-sm">
              <Image
                src="/images/hero2.jpg"
                alt="Paysage et lumière chaude de Madagascar"
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
            <div className="panneau absolute -bottom-6 left-5 right-5 max-w-64 p-4 md:left-8">
              <p className="font-titre font-bold text-foret">Fait ici, pour vous</p>
              <p className="mt-1 text-sm text-encre/80">
                Quatre métiers, une équipe locale.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-pointillee section-site bg-sauge">
        <div className="container-site">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionIntro
              surtitre="Nos services"
              titre="Quatre services, une seule équipe"
              texte="Chaque demande est unique. Nous prenons le temps de comprendre votre contexte avant d'agir."
            />
            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-sauge-pale bg-ivoire px-4 py-2 text-sm font-medium text-foret transition-all duration-300 hover:border-foret hover:bg-creme"
            >
              Tout voir
              <ArrowUpRight
                strokeWidth={1.5}
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {services.map((service, index) => (
              <div key={service.slug} className={`animate-monter ${delais[index]}`}>
                <CarteService service={service} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-site">
        <div className="container-site">
          <div className="panneau grid items-center gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-10">
            <div className="animate-zoom">
              <div className="carte-interne relative aspect-square overflow-hidden p-6">
                <div className="surface-pointillee absolute inset-0 opacity-40" aria-hidden="true" />
                <ReseauMadagascar className="relative h-full w-full text-foret" />
                <span className="absolute right-5 bottom-5 rounded-full bg-ivoire px-4 py-2 text-xs font-medium text-foret shadow-sm">
                  Ancrage local · vision connectée
                </span>
              </div>
            </div>
            <div className="animate-glisser-droite">
              <SectionIntro
                surtitre="Notre ancrage"
                titre="Une entreprise malgache, des usages concrets"
                texte="Nous relions les personnes, les biens et les produits aux bonnes solutions, avec une connaissance du terrain et des attentes locales."
              />
              <ul className="liste-points mt-8">
                {engagements.map((point) => (
                  <li key={point} className="point">
                    <span className="point-puce">
                      <Check strokeWidth={1.5} aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link href="/a-propos" className="bouton bouton-foret group mt-8">
                Découvrir notre histoire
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

      <section className="section-site bg-sauge">
        <div className="container-site">
          <div className="panneau grid items-center gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-10">
            <div>
              <SectionIntro
                surtitre="Sur le terrain"
                titre="Des produits locaux, du producteur au professionnel"
                texte="Nous collectons, stockons et distribuons des produits agricoles et artisanaux pour les entreprises, restaurants et supermarchés."
              />
              <Link
                href="/services/produits-locaux"
                className="bouton bouton-foret group mt-8"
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
        <Link href="/contact" className="bouton bouton-clair group">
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
