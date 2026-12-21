import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Collier } from "@/components/Decorations";
import type { Service } from "@/lib/services";

type CarteServiceProps = {
  service: Service;
};

export default function CarteService({ service }: CarteServiceProps) {
  const Icone = service.icone;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex min-h-64 flex-col overflow-hidden rounded-2xl border border-sauge-pale bg-ivoire p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foret hover:shadow-md"
    >
      <Collier className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 text-foret opacity-40 transition-transform duration-500 group-hover:scale-125" />

      <span className="relative mb-5 inline-flex w-fit rounded-full bg-sauge-pale p-3 text-foret transition-transform duration-300 group-hover:scale-110">
        <Icone strokeWidth={1.5} aria-hidden="true" />
      </span>

      <h3 className="relative text-xl text-encre">{service.titre}</h3>
      <p className="relative mt-2 max-w-[30ch] text-encre/85">{service.resume}</p>

      <span className="relative mt-auto flex items-center gap-2 pt-5 text-sm font-medium text-foret">
        Découvrir
        <ArrowUpRight
          strokeWidth={1.5}
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </span>
    </Link>
  );
}

