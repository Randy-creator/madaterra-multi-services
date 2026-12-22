"use client";

import { useEffect, useState } from "react";
import Link from "@/components/ui/Lien";
import { usePathname } from "next/navigation";
import { FileText, Menu, X } from "lucide-react";
import LogoMarque from "@/components/layout/LogoMarque";
import SelecteurLangue from "@/components/layout/SelecteurLangue";
import Coordonnees from "@/components/ui/Coordonnees";
import Etoiles from "@/components/ui/Etoiles";
import Fleche from "@/components/ui/Fleche";
import { navigation } from "@/lib/contenu/site";
import type { Textes } from "@/lib/contenu/textes";
import { sansLangue } from "@/lib/i18n/langues";

type HeaderProps = {
  textes: Pick<Textes, "entete" | "navigation" | "actions" | "coordonnees">;
};

export default function Header({ textes: t }: HeaderProps) {
  const [ouvert, setOuvert] = useState(false);
  const [apresHero, setApresHero] = useState(false);
  const [defile, setDefile] = useState(false);
  const pathname = sansLangue(usePathname());
  const fermer = () => setOuvert(false);
  const estActif = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Transparent au-dessus de la photo d'en-tête de page, opaque une fois celle-ci dépassée.
  useEffect(() => {
    const verifier = () => {
      const hero = document.querySelector("[data-hero]");
      setApresHero(hero ? hero.getBoundingClientRect().bottom <= 90 : true);
      setDefile(window.scrollY > 24);
    };
    verifier();
    window.addEventListener("scroll", verifier, { passive: true });
    window.addEventListener("resize", verifier);
    return () => {
      window.removeEventListener("scroll", verifier);
      window.removeEventListener("resize", verifier);
    };
  }, [pathname]);

  // Menu mobile ouvert : page figée, fermeture par Échap ou retour en grand écran.
  useEffect(() => {
    if (!ouvert) return;
    const precedent = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const clavier = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOuvert(false);
    };
    const grandEcran = window.matchMedia("(min-width: 1024px)");
    const auChangement = () => {
      if (grandEcran.matches) setOuvert(false);
    };
    window.addEventListener("keydown", clavier);
    grandEcran.addEventListener("change", auChangement);
    return () => {
      document.body.style.overflow = precedent;
      window.removeEventListener("keydown", clavier);
      grandEcran.removeEventListener("change", auChangement);
    };
  }, [ouvert]);

  return (
    <header
      className="entete"
      data-etat={apresHero || ouvert ? "plein" : "auto"}
      data-defile={defile || ouvert ? "oui" : "non"}
      data-menu={ouvert ? "ouvert" : "ferme"}
    >
      <div className="entete-barre container-site flex items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={fermer}>
          <LogoMarque className="h-10 w-10 flex-none" />
          <span className="min-w-0 leading-none">
            <span className="entete-marque block font-titre text-xl font-bold">Madaterra</span>
            <span className="entete-sous mt-1 hidden text-[0.65rem] font-semibold tracking-[0.2em] whitespace-nowrap uppercase min-[400px]:block lg:hidden xl:block">
              Immo · Services · Transport
            </span>
          </span>
        </Link>

        <nav aria-label={t.entete.navigationPrincipale} className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={estActif(item.href) ? "page" : undefined}
              className={`lien-nav whitespace-nowrap py-2 text-[0.95rem] font-medium transition-opacity duration-300 hover:opacity-100 ${
                estActif(item.href) ? "opacity-100" : "opacity-75"
              }`}
            >
              {t.navigation[item.cle]}
            </Link>
          ))}
        </nav>

        <div className="flex flex-none items-center gap-2">
          <SelecteurLangue libelle={t.entete.langue} className="mr-1 hidden sm:block" />
          <Link
            href="/devis"
            onClick={fermer}
            aria-label={t.actions.demanderDevis}
            className="bouton bouton-primaire h-11 px-4! text-sm! lg:h-auto lg:px-6! lg:text-[0.9375rem]!"
          >
            <FileText strokeWidth={1.75} aria-hidden="true" className="h-4 w-4 lg:hidden" />
            <span className="hidden sm:inline xl:hidden">{t.entete.devisCourt}</span>
            <span className="hidden xl:inline">{t.actions.demanderDevis}</span>
          </Link>

          <button
            type="button"
            className="entete-menu inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/25 transition-all duration-300 active:scale-90 lg:hidden"
            onClick={() => setOuvert((value) => !value)}
            aria-expanded={ouvert}
            aria-controls="navigation-mobile"
            aria-label={ouvert ? t.entete.fermerMenu : t.entete.ouvrirMenu}
          >
            <span className="relative h-5 w-5">
              <Menu
                strokeWidth={1.75}
                aria-hidden="true"
                className={`absolute inset-0 h-5 w-5 transition-all duration-500 ${ouvert ? "rotate-90 scale-50 opacity-0" : ""}`}
              />
              <X
                strokeWidth={1.75}
                aria-hidden="true"
                className={`absolute inset-0 h-5 w-5 transition-all duration-500 ${ouvert ? "" : "-rotate-90 scale-50 opacity-0"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div id="navigation-mobile" className="menu-mobile lg:hidden" data-ouvert={ouvert} inert={!ouvert}>
        <nav aria-label={t.entete.navigationMobile} className="container-site flex min-h-full flex-col pt-4 pb-8">
          <ul className="flex flex-col">
            {navigation.map((item, index) => {
              const actif = estActif(item.href);
              return (
                <li
                  key={item.href}
                  className="menu-mobile-element border-b border-sauge-pale"
                  style={{ transitionDelay: ouvert ? `${100 + index * 70}ms` : "0ms" }}
                >
                  <Link
                    href={item.href}
                    onClick={fermer}
                    aria-current={actif ? "page" : undefined}
                    className={`group flex items-center justify-between gap-4 py-5 font-titre text-3xl font-bold transition-colors duration-300 active:scale-[0.98] ${
                      actif ? "text-foret" : "text-encre hover:text-foret"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span className="numero w-7 text-sm">0{index + 1}</span>
                      {t.navigation[item.cle]}
                      {actif ? <Etoiles /> : null}
                    </span>
                    <span className="text-foret">
                      <Fleche />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="menu-mobile-element mt-8 grid gap-3 sm:grid-cols-2" style={{ transitionDelay: ouvert ? "420ms" : "0ms" }}>
            <Link href="/devis" onClick={fermer} className="bouton bouton-primaire group w-full py-4!">
              {t.actions.demanderDevis}
              <Fleche />
            </Link>
            <Link href="/contact" onClick={fermer} className="bouton bouton-secondaire w-full py-4!">
              {t.actions.nousEcrire}
            </Link>
          </div>

          <div
            className="menu-mobile-element mt-8 sm:hidden"
            style={{ transitionDelay: ouvert ? "460ms" : "0ms" }}
          >
            <SelecteurLangue libelle={t.entete.langue} variante="nom" />
          </div>

          <div
            className="menu-mobile-element mt-auto pt-10 text-sm text-encre/75"
            style={{ transitionDelay: ouvert ? "500ms" : "0ms" }}
          >
            <Coordonnees textes={t.coordonnees} />
          </div>
        </nav>
      </div>
    </header>
  );
}
