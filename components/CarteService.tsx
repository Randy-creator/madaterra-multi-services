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
};

const illustrations: Record<string, typeof ImmobilierConnecte> = {
  immobilier: ImmobilierConnecte,
  "assistance-administrative": DossiersNumeriques,
  "transport-logistique": LogistiqueRoute,
  "produits-locaux": ProduitsReseau,
};

export default function CarteService({ service }: CarteServiceProps) {
  const Illustration = illustrations[service.slug] ?? ImmobilierConnecte;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sauge-pale bg-ivoire transition-all duration-500 ease-out hover:-translate-y-1 hover:border-foret hover:shadow-md"
    >
      <div className="flex aspect-[16/10] items-center justify-center bg-sauge-pale/50 p-4 text-foret">
        <Illustration className="h-full w-full max-w-64 transition-transform duration-700 ease-out group-hover:scale-105" />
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
