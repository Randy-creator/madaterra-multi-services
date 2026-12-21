import Link from "next/link";
import type { Service } from "@/lib/services";

type CarteServiceProps = {
  service: Service;
};

export default function CarteService({ service }: CarteServiceProps) {
  const Icone = service.icone;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group block rounded-2xl border border-sauge-pale bg-ivoire p-6 transition-colors hover:border-foret"
    >
      <span className="mb-4 inline-flex rounded-full bg-sauge-pale p-3 text-foret">
        <Icone strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3 className="text-xl text-encre">{service.titre}</h3>
      <p className="mt-2 max-w-[28ch] text-encre/85">{service.resume}</p>
      <span className="mt-4 inline-block text-sm font-medium text-foret underline underline-offset-4">
        Découvrir
      </span>
    </Link>
  );
}
