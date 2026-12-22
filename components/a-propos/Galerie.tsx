import Image from "next/image";
import Etoiles from "@/components/ui/Etoiles";
import { galerie } from "@/lib/contenu/a-propos";
import { photo } from "@/lib/contenu/services";
import { getTextes } from "@/lib/i18n/serveur";

export default async function Galerie() {
  const t = await getTextes();
  return (
    <ul
      className="mt-14 grid auto-rows-[11rem] grid-cols-2 gap-4 md:auto-rows-[14rem] md:grid-cols-4"
      data-revele-enfants
    >
      {galerie.map(({ cle, classe, cadrage }) => (
        <li key={cle} className={`photo group ${classe}`}>
          <Image
            src={photo(cle)}
            alt={t.images[cle]}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className={`object-cover ${cadrage}`}
          />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-ivoire/90 px-3.5 py-1.5 text-sm font-semibold text-foret backdrop-blur transition-transform duration-500 group-hover:-translate-y-1">
            <Etoiles />
            {t.aPropos.galerie[cle]}
          </span>
        </li>
      ))}
    </ul>
  );
}
