import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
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
    value: site.adresse,
    icon: MapPin,
  },
  {
    label: "Téléphone",
    value: site.telephone,
    icon: Phone,
  },
  {
    label: "E-mail",
    value: site.email,
    icon: Mail,
  },
];

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
      <div>
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-foret">
          Contact
        </p>
        <h1 className="text-4xl md:text-5xl">Nous contacter</h1>
        <p className="mt-4 max-w-md text-lg text-encre/85">
          Décrivez votre besoin. Nous vous répondrons avec les informations
          utiles.
        </p>

        <dl className="mt-8 space-y-5">
          {coordonnees.map((item) => {
            const Icone = item.icon;
            return (
              <div key={item.label} className="flex gap-4">
                <span className="mt-1 inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-sauge-pale text-foret">
                  <Icone strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <dt className="font-medium">{item.label}</dt>
                  <dd className="text-encre/85">{item.value}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>

      <div className="rounded-[2rem] border border-sauge-pale bg-ivoire p-6 md:p-8">
        <h2 className="text-2xl md:text-3xl">Envoyer un message</h2>
        <Formulaire />
      </div>
    </section>
  );
}
