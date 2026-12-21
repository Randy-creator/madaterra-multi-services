import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  DossiersNumeriques,
  ImmobilierConnecte,
  LogistiqueRoute,
  ProduitsReseau,
} from "@/components/Illustrations";
import type { Service } from "@/lib/services";

type CarteServiceProps = {
  service: Service;
  index: number;
};

const illustrations: Record<string, typeof ImmobilierConnecte> = {
  immobilier: ImmobilierConnecte,
  "assistance-administrative": DossiersNumeriques,
  "transport-logistique": LogistiqueRoute,
  "produits-locaux": ProduitsReseau,
};

export default function CarteService({ service, index }: CarteServiceProps) {
  const Illustration = illustrations[service.slug] ?? ImmobilierConnecte;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="carte carte-interactive group"
    >
      <div className="relative flex aspect-[5/3] items-end justify-center overflow-hidden border-b border-sauge-pale bg-creme px-5 pt-5">
        <div className="surface-pointillee absolute inset-0 opacity-50" aria-hidden="true" />
        <span className="absolute top-4 left-5 font-titre text-3xl font-bold text-foret/20">
          0{index + 1}
        </span>
        <Illustration className="relative z-10 h-[85%] w-full max-w-52 text-foret transition-transform duration-700 ease-out group-hover:-translate-y-1" />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="text-xl leading-tight text-encre">{service.titre}</h3>
          <p className="mt-2 text-sm text-encre/85">{service.resume}</p>
        </div>
        <span className="mt-auto flex items-center justify-between border-t border-sauge-pale pt-4 text-sm font-medium text-foret">
          Découvrir
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sauge-pale transition-colors duration-500 group-hover:bg-foret group-hover:text-white">
            <ArrowUpRight
              strokeWidth={1.5}
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </span>
      </div>
    </Link>
  );
}
