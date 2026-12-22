import Image from "next/image";
import Link from "@/components/ui/Lien";
import Fleche from "@/components/ui/Fleche";
import Pastille from "@/components/ui/Pastille";
import type { Service } from "@/lib/contenu/services";
import { getTextes } from "@/lib/i18n/serveur";

export default async function CarteService({ service, index }: { service: Service; index: number }) {
  const t = await getTextes();

  return (
    <Link
      href={`/services/${service.slug}`}
      className="bloc-anime group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-sauge-pale bg-ivoire hover:border-foret"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sauge-pale">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1280px) 24vw, (min-width: 640px) 48vw, 100vw"
          className={`object-cover ${service.cadrage ?? ""} transition-transform duration-700 ease-out group-hover:scale-105`}
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center justify-between">
          <Pastille icone={service.icone} />
          <span className="numero">0{index + 1}</span>
        </div>
        <h3 className="mt-6 text-2xl">{service.titre}</h3>
        <p className="mt-2 flex-1 text-encre/75">{service.resume}</p>
        <span className="lien-fleche mt-6">
          {t.carteService.decouvrir}
          <Fleche />
        </span>
      </div>
    </Link>
  );
}
