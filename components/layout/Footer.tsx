import Link from "next/link";
import LogoMarque from "@/components/layout/LogoMarque";
import Fleche from "@/components/ui/Fleche";
import Surtitre from "@/components/ui/Surtitre";
import { services } from "@/lib/contenu/services";
import { annee, coordonnees, navigation, site } from "@/lib/contenu/site";

const lien = "lien-pied text-white/70 hover:text-white";

type ColonneLiensProps = {
  titre: string;
  liens: readonly { href: string; label: string }[];
};

function ColonneLiens({ titre, liens }: ColonneLiensProps) {
  return (
    <div>
      <p className="font-semibold">{titre}</p>
      <ul className="mt-4 space-y-2.5">
        {liens.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={lien}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-foret text-white">
      <div className="container-site">
        <div
          className="grid gap-10 border-b border-white/15 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr] lg:items-end"
          data-revele
        >
          <div>
            <Surtitre clair className="mb-5 text-sauge-pale">
              Échangeons
            </Surtitre>
            <h2 className="max-w-3xl text-4xl md:text-6xl">Parlons de votre projet</h2>
            <p className="mt-6 max-w-xl text-lg text-white/75">
              Décrivez-nous votre besoin. Nous revenons vers vous avec des pistes concrètes et les
              prochaines étapes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/devis" className="bouton bouton-primaire group">
              Demander un devis
              <Fleche />
            </Link>
            <Link href="/services" className="bouton bouton-contour-clair">
              Nos services
            </Link>
          </div>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-creme p-0.5">
                <LogoMarque className="h-10 w-10" />
              </span>
              <span className="font-titre text-xl font-bold">{site.court}</span>
            </div>
            <p className="mt-5 max-w-xs text-white/70">{site.description}</p>
          </div>

          <ColonneLiens titre="Navigation" liens={navigation} />
          <ColonneLiens
            titre="Services"
            liens={services.map((service) => ({
              href: `/services/${service.slug}`,
              label: service.titre,
            }))}
          />

          <div>
            <p className="font-semibold">Nous joindre</p>
            <ul className="mt-4 space-y-2.5 text-white/70">
              {coordonnees.map(({ libelle, valeur }) => (
                <li key={libelle}>
                  {libelle === "Adresse" ? valeur : `${libelle} : ${valeur}`}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-6 text-sm text-white/55">
          <p>
            © {annee} {site.nom}
          </p>
          <Link href="/mentions-legales" className="lien-pied hover:text-white">
            Mentions légales et crédits photo
          </Link>
        </div>
      </div>
    </footer>
  );
}
