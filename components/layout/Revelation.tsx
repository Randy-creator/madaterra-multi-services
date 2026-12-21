"use client";

import { useEffect } from "react";

/* Fait apparaître en douceur les éléments [data-revele] et [data-revele-enfants]
   quand ils entrent dans l'écran (y compris après un changement de page). */
export default function Revelation() {
  useEffect(() => {
    const racine = document.documentElement;
    if (!racine.classList.contains("js-revele")) return;

    const vus = new WeakSet<Element>();
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (!entree.isIntersecting) continue;
          const element = entree.target;
          element.classList.add("est-visible");
          observateur.unobserve(element);
          window.setTimeout(() => element.classList.add("fini"), 1500);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const parcourir = () => {
      document.querySelectorAll("[data-revele], [data-revele-enfants]").forEach((element) => {
        if (vus.has(element)) return;
        vus.add(element);
        observateur.observe(element);
      });
    };

    parcourir();
    let attente = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(attente);
      attente = requestAnimationFrame(parcourir);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observateur.disconnect();
      mutations.disconnect();
      cancelAnimationFrame(attente);
    };
  }, []);

  return null;
}
