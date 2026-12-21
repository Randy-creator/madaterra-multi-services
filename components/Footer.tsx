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
    <footer className="bg-foret py-20 text-white md:py-28">
      <div className="container-site">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-creme font-titre text-lg font-bold text-foret">
                M
              </span>
              <span className="font-titre text-xl font-bold">{site.nom}</span>
            </div>
            <p className="mt-6 max-w-md text-white/85">{site.description}</p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-argile px-7 py-3.5 font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:opacity-90"
            >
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
                    <Icone
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="mt-1 h-5 w-5 flex-none text-creme"
                    />
                    <span className="max-w-[24ch]">{item.texte}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/20 pt-6 text-sm text-white/70">
          <p>© {annee} {site.court}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
