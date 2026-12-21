"use client";

import { useId, useState } from "react";

/* Questions fréquentes : ouverture et fermeture fluides, une question à la fois. */
export default function Faq({ elements }: { elements: { question: string; reponse: string }[] }) {
  const [ouverte, setOuverte] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="bloc divide-y divide-sauge-pale py-2! md:py-2!" data-revele>
      {elements.map((item, index) => {
        const estOuverte = ouverte === index;
        const idReponse = `${base}-reponse-${index}`;
        return (
          <div key={item.question} className="py-2">
            <h3>
              <button
                type="button"
                aria-expanded={estOuverte}
                aria-controls={idReponse}
                onClick={() => setOuverte(estOuverte ? null : index)}
                className="group flex w-full items-center justify-between gap-4 rounded-2xl py-4 text-left font-titre text-lg font-bold transition-colors duration-300 hover:text-foret md:text-xl"
              >
                {item.question}
                <span
                  className={`pastille h-10 w-10 transition-all duration-500 group-active:scale-90 ${
                    estOuverte ? "rotate-180 bg-foret! text-white!" : ""
                  }`}
                >
                  <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                    <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={idReponse}
              role="region"
              className="depliable"
              data-ouvert={estOuverte}
              inert={!estOuverte}
            >
              <div>
                <p
                  className={`max-w-3xl pb-4 text-encre/80 transition-transform duration-500 ${
                    estOuverte ? "translate-y-0" : "-translate-y-2"
                  }`}
                >
                  {item.reponse}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
