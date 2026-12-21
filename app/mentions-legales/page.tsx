import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site MADATERRA.",
};

export default function MentionsLegalesPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <h1 className="text-4xl md:text-5xl">Mentions légales</h1>
      <div className="mt-8 space-y-4 text-encre/85">
        <p>{site.nom}, SARL au capital de 2 000 000 Ariary.</p>
        <p>Siège social : {site.adresse}.</p>
        <p>RCS : à compléter. NIF : à compléter. STAT : à compléter.</p>
        <p>Responsable de la publication : à compléter.</p>
        <p>Hébergeur : Vercel Inc.</p>
        <p>
          Les informations envoyées par le formulaire servent uniquement à
          répondre à votre demande.
        </p>
      </div>
    </section>
  );
}
