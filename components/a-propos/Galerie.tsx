import Image from "next/image";
import Etoiles from "@/components/ui/Etoiles";
import { galerie } from "@/lib/contenu/a-propos";

export default function Galerie() {
  return (
    <ul
      className="mt-14 grid auto-rows-[11rem] grid-cols-2 gap-4 md:auto-rows-[14rem] md:grid-cols-4"
      data-revele-enfants
    >
      {galerie.map((photo) => (
        <li key={photo.image} className={`photo group ${photo.classe}`}>
          <Image
            src={photo.image}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className={`object-cover ${photo.cadrage ?? ""}`}
          />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-ivoire/90 px-3.5 py-1.5 text-sm font-semibold text-foret backdrop-blur transition-transform duration-500 group-hover:-translate-y-1">
            <Etoiles />
            {photo.legende}
          </span>
        </li>
      ))}
    </ul>
  );
}
