import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Feuille, Spirale } from "@/components/Decorations";
import { annee, navigation, site } from "@/lib/site";

const coordonnees = [
  { label: "Adresse", icon: MapPin, texte: site.adresse },
  { label: "Téléphone", icon: Phone, texte: site.telephone },
  { label: "E-mail", icon: Mail, texte: site.email },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-foret px-5 py-14 text-white md:px-8 md:py-20">
      <Feuille className="pointer-events-none absolute -top-24 -right-16 h-80 w-80 text-creme" />
      <Spirale className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 text-creme" />

      <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-creme font-titre text-xl font-bold text-foret">
              M
            </span>
            <span className="font-titre text-2xl font-bold">{site.nom}</span>
          </div>
          <p className="mt-6 max-w-md text-white/85">{site.description}</p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-argile px-6 py-3 font-medium text-white transition-all hover:-translate-y-0.5 hover:opacity-90"
          >
            Parlons de votre projet
            <ArrowUpRight strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div>
          <p className="font-titre text-xl font-bold">Navigation</p>
          <ul className="mt-5 space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/mentions-legales"
                className="text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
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
                <li key={item.label} className="flex gap-3 text-white/85">
                  <Icone strokeWidth={1.5} aria-hidden="true" className="mt-1 h-5 w-5 flex-none" />
                  <span>{item.texte}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="relative mx-auto mt-14 max-w-6xl border-t border-white/20 pt-6 text-sm text-white/70">
        <p>© {annee} {site.court}. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

