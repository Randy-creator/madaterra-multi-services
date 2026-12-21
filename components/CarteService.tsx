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
      className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-sauge-pale bg-ivoire transition-all duration-500 ease-out hover:-translate-y-1 hover:border-foret hover:shadow-md"
    >
      <div className="relative flex aspect-[5/3] items-end justify-start overflow-hidden bg-sauge-pale/50 p-5 text-foret">
        <span className="absolute top-4 left-5 font-titre text-5xl font-bold text-foret/15">
          0{index + 1}
        </span>
        <Illustration className="relative z-10 h-4/5 w-full max-w-56 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:-translate-y-1" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl text-encre">{service.titre}</h3>
        <p className="mt-2 flex-1 text-encre/85">{service.resume}</p>
        <span className="mt-5 flex items-center gap-2 text-sm font-medium text-foret">
          Découvrir
          <ArrowUpRight
            strokeWidth={1.5}
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </span>
      </div>
    </Link>
  );
}
