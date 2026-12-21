import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { annee, navigation, site } from "@/lib/site";

const coordonnees = [
  { label: "Adresse", icon: MapPin, texte: site.adresse },
  { label: "Téléphone", icon: Phone, texte: site.telephone },
  { label: "E-mail", icon: Mail, texte: site.email },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-foret section-site text-white">
      <div className="surface-pointillee pointer-events-none absolute inset-0 opacity-15" aria-hidden="true" />
      <div className="container-site relative">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-[0.9rem] bg-creme font-titre text-lg font-bold text-foret">
                M
              </span>
              <span className="font-titre text-xl font-bold">{site.nom}</span>
            </div>
            <p className="mt-6 max-w-md text-white/85">{site.description}</p>
            <Link href="/contact" className="bouton bouton-primaire group mt-8">
              Parlons de votre projet
              <ArrowUpRight
                strokeWidth={1.5}
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div>
            <p className="font-titre text-lg font-bold">Navigation</p>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block text-white/80 underline-offset-4 transition-all duration-300 hover:translate-x-1 hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/mentions-legales"
                  className="inline-block text-white/80 underline-offset-4 transition-all duration-300 hover:translate-x-1 hover:text-white hover:underline"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-titre text-lg font-bold">Nous joindre</p>
            <ul className="mt-5 space-y-4">
              {coordonnees.map((item) => {
                const Icone = item.icon;
                return (
                  <li key={item.label} className="flex gap-3 text-white/80">
                    <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-white/10 text-creme">
                      <Icone strokeWidth={1.5} aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span className="max-w-[24ch]">{item.texte}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-6 text-sm text-white/70">
          <p>
            © {annee} {site.court}. Tous droits réservés.
          </p>
          <p>Fait à Madagascar</p>
        </div>
      </div>
    </footer>
  );
}
