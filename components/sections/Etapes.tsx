import { ArrowRight } from "lucide-react";
import Pastille from "@/components/ui/Pastille";
import { etapesMethode } from "@/lib/contenu/methode";

export default function Etapes() {
  return (
    <ol className="mt-14 grid gap-4 md:grid-cols-3" data-revele-enfants>
      {etapesMethode.map((etape, index) => (
        <li key={etape.titre} className="bloc bloc-anime relative">
          {index < etapesMethode.length - 1 ? (
            <span
              aria-hidden="true"
              className="absolute top-1/2 -right-7 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-sauge-pale bg-creme text-argile md:flex"
            >
              <ArrowRight strokeWidth={1.75} className="h-4 w-4" />
            </span>
          ) : null}
          <div className="flex items-center justify-between">
            <Pastille icone={etape.icone} />
            <span className="numero">0{index + 1}</span>
          </div>
          <h3 className="mt-8 text-2xl">{etape.titre}</h3>
          <p className="mt-3 text-encre/75">{etape.texte}</p>
        </li>
      ))}
    </ol>
  );
}
