import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Feuille, Spirale } from "@/components/Decorations";
import { Baobab, CarteMadagascar } from "@/components/Illustrations";
import { annee, navigation, site } from "@/lib/site";

const coordonnees = [
  { label: "Adresse", icon: MapPin, texte: site.adresse },
  { label: "Téléphone", icon: Phone, texte: site.telephone },
  { label: "E-mail", icon: Mail, texte: site.email },
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-foret px-5 py-14 text-white md:px-8 md:py-20">
      <Feuille className="flottement pointer-events-none absolute -top-24 -right-16 h-96 w-96 text-creme" />
      <Spirale className="flottement-lent pointer-events-none absolute -bottom-36 left-1/4 h-96 w-96 text-creme" />
      <CarteMadagascar className="pointer-events-none absolute top-10 right-8 hidden h-80 text-creme opacity-25 lg:block" />

      <div className="relative mx-auto grid w-full max-w-[90rem] gap-12 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-creme font-titre text-2xl font-bold text-foret transition-transform duration-500 hover:rotate-12">
              M
            </span>
            <span className="font-titre text-2xl font-bold">{site.nom}</span>
          </div>
          <p className="mt-6 max-w-md text-white/85">{site.description}</p>
          <p className="mt-4 font-titre text-lg text-creme">Fait pour Madagascar, avec Madagascar.</p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all duration-500 hover:-translate-y-1 hover:opacity-90"
          >
            Parlons de votre projet
            <ArrowUpRight
              strokeWidth={1.5}
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        <div>
          <p className="font-titre text-xl font-bold">Navigation</p>
          <ul className="mt-5 space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block text-white/85 underline-offset-4 transition-all duration-300 hover:translate-x-1 hover:text-white hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/mentions-legales"
                className="inline-block text-white/85 underline-offset-4 transition-all duration-300 hover:translate-x-1 hover:text-white hover:underline"
              >
                Mentions légales
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-titre text-xl font-bold">Nous joindre</p>
          <ul className="mt-5 space-y-4">
            {coordonnees.map((item) => {
              const Icone = item.icon;
              return (
                <li key={item.label} className="group flex gap-3 text-white/85">
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-sauge-pale/20 text-creme transition-all duration-500 group-hover:rotate-6 group-hover:bg-sauge-pale group-hover:text-foret">
                    <Icone strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="max-w-[24ch]">{item.texte}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <Baobab className="flottement hidden h-40 w-full text-creme opacity-60 lg:block" />
      </div>

      <div className="relative mx-auto mt-14 w-full max-w-[90rem] border-t border-white/20 pt-6 text-sm text-white/70">
        <p>© {annee} {site.court}. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
