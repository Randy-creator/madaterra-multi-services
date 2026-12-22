import { Clock3 } from "lucide-react";
import Pastille from "@/components/ui/Pastille";
import { coordonnees } from "@/lib/contenu/site";
import type { Textes } from "@/lib/contenu/textes";

type CoordonneesProps = {
  textes: Textes["coordonnees"];
  /** "detaillee" : pastilles et libellés ; "compacte" : icônes en ligne. */
  variante?: "detaillee" | "compacte";
  avecDelai?: boolean;
  className?: string;
};

export default function Coordonnees({
  textes: t,
  variante = "compacte",
  avecDelai = false,
  className = "",
}: CoordonneesProps) {
  const elements = [
    ...coordonnees,
    ...(avecDelai ? [{ cle: "reponse", valeur: t.delaiReponse, icone: Clock3 } as const] : []),
  ];

  if (variante === "detaillee") {
    return (
      <ul className={`space-y-6 ${className}`}>
        {elements.map(({ cle, valeur, icone }) => (
          <li key={cle} className="flex gap-4">
            <Pastille icone={icone} />
            <div>
              <p className="surtitre">{t[cle]}</p>
              <p className="mt-1 text-encre/85">{valeur}</p>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={`space-y-3 ${className}`}>
      {elements.map(({ cle, valeur, icone: Icone }) => (
        <li key={cle} className="flex gap-3">
          <Icone strokeWidth={1.5} aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-foret" />
          <span>
            <span className="sr-only">{t[cle]}: </span>
            {valeur}
          </span>
        </li>
      ))}
    </ul>
  );
}
