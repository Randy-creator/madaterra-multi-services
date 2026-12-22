"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "@/components/ui/Lien";
import Fleche from "@/components/ui/Fleche";
import ListeCoches from "@/components/ui/ListeCoches";
import Pastille from "@/components/ui/Pastille";
import { assemblerServices } from "@/lib/contenu/services";
import type { Textes } from "@/lib/contenu/textes";

/* Onglets accessibles (flèches du clavier) : liste des services à gauche, détail à droite. */
export default function ExplorateurServices({
  textes: t,
}: {
  textes: Pick<Textes, "services" | "images" | "explorateur" | "actions">;
}) {
  const services = assemblerServices(t);
  const [actif, setActif] = useState(0);
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);
  const panneau = useRef<HTMLDivElement>(null);
  const service = services[actif];

  const auClavier = (event: KeyboardEvent<HTMLButtonElement>) => {
    const sens = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!sens) return;
    event.preventDefault();
    const suivant = (actif + sens + services.length) % services.length;
    setActif(suivant);
    onglets.current[suivant]?.focus();
  };

  return (
    <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)]" data-revele>
      <div role="tablist" aria-label={t.explorateur.titre} aria-orientation="vertical" className="grid content-start gap-3">
        {services.map((item, index) => {
          const estActif = index === actif;
          return (
            <button
              key={item.slug}
              ref={(element) => {
                onglets.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`onglet-${item.slug}`}
              aria-selected={estActif}
              aria-controls="panneau-service"
              tabIndex={estActif ? 0 : -1}
              onClick={() => {
                setActif(index);
                if (window.matchMedia("(max-width: 1023px)").matches) {
                  panneau.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              onMouseEnter={() => setActif(index)}
              onKeyDown={auClavier}
              className={`group flex items-center gap-5 rounded-[1.75rem] border p-5 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] md:p-6 ${
                estActif
                  ? "border-foret bg-ivoire shadow-[0_20px_40px_-28px_rgb(63_94_69/0.5)] lg:translate-x-2"
                  : "border-sauge-pale bg-transparent hover:translate-x-1 hover:border-sauge hover:bg-ivoire"
              }`}
            >
              <Pastille icone={item.icone} className={estActif ? "bg-foret! text-white! -rotate-6" : ""} />
              <span className="min-w-0 flex-1">
                <span className="block font-titre text-xl font-bold">{item.titre}</span>
                <span className="mt-1 block text-encre/70">{item.resume}</span>
              </span>
              <span className="numero">0{index + 1}</span>
            </button>
          );
        })}
        <Link href="/services" className="lien-fleche group mt-3 px-2">
          {t.explorateur.voirTout}
          <Fleche />
        </Link>
      </div>

      <div
        id="panneau-service"
        ref={panneau}
        role="tabpanel"
        aria-labelledby={`onglet-${service.slug}`}
        className="scroll-mt-24 overflow-hidden rounded-[1.75rem] border border-sauge-pale bg-ivoire"
      >
        <div key={service.slug} className="animate-monter">
          <div className="relative aspect-[16/9] overflow-hidden bg-sauge-pale xl:aspect-[21/9]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={`photo-change object-cover ${service.cadrage ?? ""}`}
            />
          </div>
          <div className="grid gap-10 p-8 md:p-10 xl:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="surtitre">{service.publics.join(" · ")}</p>
              <h3 className="mt-4 text-3xl md:text-4xl">{service.titre}</h3>
              <p className="mt-4 text-lg text-encre/80">{service.description}</p>
              <div className="mt-8">
                <ListeCoches elements={service.prestations} />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="rounded-[1.25rem] bg-creme p-6">
                <p className="font-titre text-lg font-bold">{t.explorateur.parExemple}</p>
                <ul className="mt-3 space-y-2 text-encre/75">
                  {service.situations.map((situation) => (
                    <li key={situation}>— {situation}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 xl:mt-auto xl:pt-6">
                <Link href={`/services/${service.slug}`} className="bouton bouton-foret group">
                  {t.actions.decouvrirService}
                  <Fleche />
                </Link>
                <Link href={`/devis#service=${service.slug}`} className="bouton bouton-secondaire">
                  {t.actions.demanderDevis}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
