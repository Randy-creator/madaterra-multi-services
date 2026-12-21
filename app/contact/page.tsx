import type { Metadata } from "next";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Feuille, Spirale } from "@/components/Decorations";
import { Baobab, CarteMadagascar } from "@/components/Illustrations";
import { site } from "@/lib/site";
import Formulaire from "./Formulaire";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez MADATERRA pour vos besoins en immobilier, assistance administrative, transport ou produits locaux.",
};

const coordonnees = [
  { label: "Adresse", valeur: site.adresse, icon: MapPin },
  { label: "Téléphone", valeur: site.telephone, icon: Phone },
  { label: "E-mail", valeur: site.email, icon: Mail },
];

const sujets = [
  "Un bien à acheter, vendre ou confier en gestion",
  "Un dossier administratif à préparer ou suivre",
  "Un transport de marchandises ou de personnes",
  "Un approvisionnement en produits locaux",
];

export default function ContactPage() {
  return (
    <section className="relative flex min-h-[calc(100svh-12rem)] w-full items-center overflow-hidden px-5 py-14 md:px-8 md:py-20">
      <Spirale className="flottement-lent pointer-events-none absolute -top-28 -right-20 h-96 w-96 text-foret" />
      <Feuille className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 text-foret" />
      <CarteMadagascar className="pointer-events-none absolute top-8 left-4 hidden h-96 text-foret opacity-20 xl:block" />

      <div className="relative mx-auto grid w-full max-w-[90rem] items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="animate-glisser-droite">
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
                <div key={item.label} className="group flex gap-4">
                  <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-sauge-pale text-foret transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Icone strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-medium">{item.label}</dt>
                    <dd className="text-encre/85">{item.valeur}</dd>
                  </div>
                </div>
              );
            })}
            <div className="group flex gap-4">
              <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-sauge-pale text-foret transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Clock3 strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <dt className="font-medium">Réponse</dt>
                <dd className="text-encre/85">
                  Nous revenons vers vous après réception du message.
                </dd>
              </div>
            </div>
          </dl>

          <div className="relative mt-10 overflow-hidden rounded-[2rem] border border-sauge-pale bg-ivoire p-6">
            <Baobab className="flottement pointer-events-none absolute -right-6 -bottom-10 h-40 w-40 text-foret opacity-20" />
            <h2 className="relative text-xl">Vous pouvez nous écrire à propos de</h2>
            <ul className="relative mt-4 space-y-3">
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

        <div className="animate-zoom relative rounded-[2rem] border border-sauge-pale bg-ivoire p-6 shadow-sm md:p-10">
          <Feuille className="pointer-events-none absolute -top-10 -right-10 h-48 w-48 text-foret opacity-30" />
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
