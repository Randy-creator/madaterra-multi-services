import { Clock3 } from "lucide-react";
import Pastille from "@/components/ui/Pastille";
import { coordonnees } from "@/lib/contenu/site";

const delaiReponse = {
  libelle: "Réponse",
  valeur: "Nous revenons vers vous après réception de votre message.",
  icone: Clock3,
};

type CoordonneesProps = {
  /** "detaillee" : pastilles et libellés ; "compacte" : icônes en ligne. */
  variante?: "detaillee" | "compacte";
  avecDelai?: boolean;
  className?: string;
};

export default function Coordonnees({
  variante = "compacte",
  avecDelai = false,
  className = "",
}: CoordonneesProps) {
  const elements = avecDelai ? [...coordonnees, delaiReponse] : coordonnees;

  if (variante === "detaillee") {
    return (
      <ul className={`space-y-6 ${className}`}>
        {elements.map(({ libelle, valeur, icone }) => (
          <li key={libelle} className="flex gap-4">
            <Pastille icone={icone} />
            <div>
              <p className="surtitre">{libelle}</p>
              <p className="mt-1 text-encre/85">{valeur}</p>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={`space-y-3 ${className}`}>
      {elements.map(({ libelle, valeur, icone: Icone }) => (
        <li key={libelle} className="flex gap-3">
          <Icone strokeWidth={1.5} aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-foret" />
          <span>
            <span className="sr-only">{libelle} : </span>
            {valeur}
          </span>
        </li>
      ))}
    </ul>
  );
}
