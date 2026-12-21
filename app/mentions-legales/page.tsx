import type { Metadata } from "next";
import { site } from "@/lib/contenu/site";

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
    "Les informations envoyées par les formulaires de contact et de devis sont transmises par e-mail à MADATERRA et servent uniquement à répondre à votre demande. Elles ne sont ni revendues ni utilisées à d'autres fins. Pour toute demande de rectification ou de suppression, contactez-nous.",
  ],
  [
    "Crédits photo",
    "Photographies publiées sur Unsplash : Sitraka Mamy Tantely Andriamialijaona (hautes terres, centre d'Antananarivo), Brent Ninaber (maisons d'Antananarivo), Rafael Peier (route des baobabs), Elle Leontiev (zébus sur la piste des baobabs), Noah Grossenbacher (baobabs au crépuscule), Sandy Ravaloniaina (récolte du riz, Rova, rizière).",
  ],
];

export default function MentionsLegalesPage() {
  return (
    <section className="container-etroit pt-12 pb-20 md:pt-20 md:pb-28">
      <p className="surtitre">Informations légales</p>
      <h1 className="mt-5 text-4xl md:text-6xl">Mentions légales</h1>
      <dl className="mt-12 divide-y divide-sauge-pale border-y border-sauge-pale">
        {mentions.map(([titre, valeur]) => (
          <div key={titre} className="grid gap-2 py-6 md:grid-cols-[16rem_1fr] md:gap-8">
            <dt className="font-titre text-lg font-bold">{titre}</dt>
            <dd className="text-encre/80">{valeur}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
