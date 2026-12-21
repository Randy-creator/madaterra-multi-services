import type { Metadata } from "next";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Feuille, Spirale } from "@/components/Decorations";
import { site } from "@/lib/site";
import Formulaire from "./Formulaire";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez MADATERRA pour vos besoins en immobilier, assistance administrative, transport ou produits locaux.",
};

const coordonnees = [
  {
    label: "Adresse",
    valeur: site.adresse,
    icon: MapPin,
  },
  {
    label: "Téléphone",
    valeur: site.telephone,
    icon: Phone,
  },
  {
    label: "E-mail",
    valeur: site.email,
    icon: Mail,
  },
];

const sujets = [
  "Un bien à acheter, vendre ou confier en gestion",
  "Un dossier administratif à préparer ou suivre",
  "Un transport de marchandises ou de personnes",
  "Un approvisionnement en produits locaux",
];

export default function ContactPage() {
  return (
    <section className="relative mx-auto min-h-[calc(100svh-12rem)] max-w-6xl overflow-hidden px-5 py-14 md:px-8 md:py-20">
      <Spirale className="flottement-lent pointer-events-none absolute -top-28 -right-20 h-80 w-80 text-foret" />
      <Feuille className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 text-foret" />

      <div className="relative grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-foret">
            Contact
          </p>
          <h1 className="text-4xl md:text-6xl">Nous contacter</h1>
          <p className="mt-5 max-w-md text-lg text-encre/85">
            Décrivez votre besoin. Nous vous répondons avec les informations
            utiles pour avancer.
          </p>

          <dl className="mt-10 space-y-5">
            {coordonnees.map((item) => {
              const Icone = item.icon;
              return (
                <div key={item.label} className="flex gap-4">
                  <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-sauge-pale text-foret">
                    <Icone strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-medium">{item.label}</dt>
                    <dd className="text-encre/85">{item.valeur}</dd>
                  </div>
                </div>
              );
            })}
            <div className="flex gap-4">
              <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-sauge-pale text-foret">
                <Clock3 strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <dt className="font-medium">Réponse</dt>
                <dd className="text-encre/85">Nous revenons vers vous après réception du message.</dd>
              </div>
            </div>
          </dl>

          <div className="mt-10 rounded-[2rem] border border-sauge-pale bg-ivoire p-6">
            <h2 className="text-xl">Vous pouvez nous écrire à propos de</h2>
            <ul className="mt-4 space-y-3">
              {sujets.map((sujet) => (
                <li key={sujet} className="flex gap-3 text-encre/85">
                  <ArrowUpRight
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 flex-none text-foret"
                  />
                  <span>{sujet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative rounded-[2rem] border border-sauge-pale bg-ivoire p-6 shadow-sm md:p-10">
          <Feuille className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 text-foret opacity-30" />
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-foret">
              Formulaire
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl">Envoyer un message</h2>
            <p className="mt-3 text-encre/85">
              Renseignez vos coordonnées et votre demande.
            </p>
          </div>
          <Formulaire />
        </div>
      </div>
    </section>
  );
}
