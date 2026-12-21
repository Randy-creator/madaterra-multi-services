import type { Metadata } from "next";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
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
  {
    label: "Réponse",
    valeur: "Nous revenons vers vous après réception du message.",
    icon: Clock3,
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
    <section className="section-site">
      <div className="container-site grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="animate-glisser-droite">
          <p className="surtitre mb-4">Contact</p>
          <h1 className="text-4xl md:text-6xl">Nous contacter</h1>
          <p className="mt-6 max-w-xl text-lg text-encre/85">
            Décrivez votre besoin. Nous vous répondons avec les informations
            utiles pour avancer.
          </p>

          <dl className="mt-10 grid gap-3">
            {coordonnees.map((item) => {
              const Icone = item.icon;
              return (
                <div key={item.label} className="carte-interne flex flex-row gap-4 p-4">
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-sauge-pale text-foret">
                    <Icone strokeWidth={1.5} aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="font-medium">{item.label}</dt>
                    <dd className="text-sm text-encre/85">{item.valeur}</dd>
                  </div>
                </div>
              );
            })}
          </dl>

          <div className="carte mt-8 p-6">
            <h2 className="text-xl">Vous pouvez nous écrire à propos de</h2>
            <ul className="liste-points mt-5">
              {sujets.map((sujet) => (
                <li key={sujet} className="point">
                  <span className="point-puce">
                    <ArrowUpRight
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                    />
                  </span>
                  {sujet}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="panneau animate-zoom p-6 md:p-8">
          <div className="border-b border-sauge-pale pb-6">
            <p className="surtitre">Formulaire</p>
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
