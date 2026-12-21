import type { Metadata } from "next";
import { FileText } from "lucide-react";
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
    <section className="section-site">
      <div className="container-site animate-glisser-droite">
        <span className="inline-flex rounded-2xl bg-sauge-pale p-3 text-foret">
          <FileText strokeWidth={1.5} aria-hidden="true" />
        </span>
        <p className="surtitre mt-6">Informations légales</p>
        <h1 className="mt-3 text-4xl md:text-6xl">Mentions légales</h1>
        <p className="mt-5 max-w-xl text-lg text-encre/85">
          Informations relatives à l&apos;éditeur et à l&apos;hébergement de ce site.
        </p>

        <dl className="panneau mt-10 divide-y divide-sauge-pale px-6 md:px-10">
          {mentions.map(([titre, valeur]) => (
            <div
              key={titre}
              className="grid gap-2 py-6 transition-transform duration-500 hover:translate-x-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8"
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
