import Link from "@/components/ui/Lien";
import LogoMarque from "@/components/layout/LogoMarque";
import Fleche from "@/components/ui/Fleche";
import Surtitre from "@/components/ui/Surtitre";
import { annee, coordonnees, navigation, site } from "@/lib/contenu/site";
import { getServices, getTextes } from "@/lib/i18n/serveur";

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

export default async function Footer() {
  const t = await getTextes();
  const services = await getServices();

  return (
    <footer className="bg-foret text-white">
      <div className="container-site">
        <div
          className="grid gap-10 border-b border-white/15 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr] lg:items-end"
          data-revele
        >
          <div>
            <Surtitre clair className="mb-5 text-sauge-pale">
              {t.pied.surtitre}
            </Surtitre>
            <h2 className="max-w-3xl text-4xl md:text-6xl">{t.pied.titre}</h2>
            <p className="mt-6 max-w-xl text-lg text-white/75">
              {t.pied.texte}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/devis" className="bouton bouton-primaire group">
              {t.actions.demanderDevis}
              <Fleche />
            </Link>
            <Link href="/services" className="bouton bouton-contour-clair">
              {t.pied.nosServices}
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
            <p className="mt-5 max-w-xs text-white/70">{t.site.description}</p>
          </div>

          <ColonneLiens
            titre={t.pied.navigation}
            liens={navigation.map(({ href, cle }) => ({ href, label: t.navigation[cle] }))}
          />
          <ColonneLiens
            titre={t.pied.services}
            liens={services.map((service) => ({
              href: `/services/${service.slug}`,
              label: service.titre,
            }))}
          />

          <div>
            <p className="font-semibold">{t.pied.nousJoindre}</p>
            <ul className="mt-4 space-y-2.5 text-white/70">
              {coordonnees.map(({ cle, valeur }) => (
                <li key={cle}>
                  {cle === "adresse" ? valeur : `${t.coordonnees[cle]}${t.communs.deuxPoints}${valeur}`}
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
            {t.pied.mentions}
          </Link>
        </div>
      </div>
    </footer>
  );
}
