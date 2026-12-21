import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { Feuille, Spirale } from "@/components/Decorations";
import { CarteMadagascar } from "@/components/Illustrations";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site MADATERRA.",
};

const mentions = [
  ["Forme juridique", `${site.nom}, SARL au capital de 2 000 000 Ariary.`],
  ["Siège social", site.adresse],
  ["Immatriculation", "RCS : à compléter. NIF : à compléter. STAT : à compléter."],
  ["Responsable de la publication", "À compléter."],
  ["Hébergeur", "Vercel Inc."],
  [
    "Données personnelles",
    "Les informations envoyées par le formulaire servent uniquement à répondre à votre demande.",
  ],
];

export default function MentionsLegalesPage() {
  return (
    <section className="relative w-full overflow-hidden px-5 py-14 md:px-8 md:py-20">
      <Feuille className="flottement pointer-events-none absolute -top-20 -right-20 h-80 w-80 text-foret" />
      <Spirale className="flottement-lent pointer-events-none absolute -bottom-28 left-1/4 h-72 w-72 text-foret" />
      <CarteMadagascar className="pointer-events-none absolute top-10 right-6 hidden h-80 text-foret opacity-20 lg:block" />

      <div className="relative mx-auto w-full max-w-5xl animate-glisser-droite">
        <span className="inline-flex rounded-full bg-sauge-pale p-3 text-foret">
          <FileText strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-4xl md:text-5xl">Mentions légales</h1>
        <p className="mt-4 max-w-2xl text-lg text-encre/85">
          Informations relatives à l&apos;éditeur et à l&apos;hébergement de ce site.
        </p>

        <dl className="mt-10 divide-y divide-sauge-pale rounded-[2rem] border border-sauge-pale bg-ivoire px-6 transition-shadow duration-500 hover:shadow-md md:px-10">
          {mentions.map(([titre, valeur]) => (
            <div
              key={titre}
              className="grid gap-2 py-6 transition-all duration-500 hover:translate-x-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8"
            >
              <dt className="font-titre text-xl font-bold">{titre}</dt>
              <dd className="text-encre/85">{valeur}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
