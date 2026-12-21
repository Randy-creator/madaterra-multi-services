import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Collier } from "@/components/Decorations";
import {
  Camion,
  CarteMadagascar,
  Maison,
  Vanille,
} from "@/components/Illustrations";
import type { Service } from "@/lib/services";

type CarteServiceProps = {
  service: Service;
};

const illustrations: Record<string, typeof Maison> = {
  immobilier: Maison,
  "assistance-administrative": CarteMadagascar,
  "transport-logistique": Camion,
  "produits-locaux": Vanille,
};

export default function CarteService({ service }: CarteServiceProps) {
  const Icone = service.icone;
  const Illustration = illustrations[service.slug] ?? Maison;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full min-h-72 flex-col overflow-hidden rounded-2xl border border-sauge-pale bg-ivoire p-6 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-foret hover:shadow-lg"
    >
      <Collier className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 text-foret opacity-40 transition-transform duration-700 group-hover:scale-125 group-hover:rotate-45" />

      <div className="relative flex items-start justify-between">
        <span className="inline-flex rounded-full bg-sauge-pale p-3 text-foret transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
          <Icone strokeWidth={1.5} aria-hidden="true" />
        </span>
        <Illustration className="h-20 w-20 text-foret opacity-25 transition-all duration-700 group-hover:-translate-y-1 group-hover:opacity-40" />
      </div>

      <h3 className="relative mt-6 text-xl text-encre">{service.titre}</h3>
      <p className="relative mt-2 max-w-[30ch] text-encre/85">{service.resume}</p>

      <span className="relative mt-auto flex items-center gap-2 pt-6 text-sm font-medium text-foret">
        Découvrir
        <ArrowUpRight
          strokeWidth={1.5}
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </span>
    </Link>
  );
}
