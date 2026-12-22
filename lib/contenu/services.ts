import type { LucideIcon } from "lucide-react";
import { Building2, FileText, Sprout, Truck } from "lucide-react";
import type { Textes } from "@/lib/contenu/textes/fr";

export type SlugService = keyof Textes["services"];

export type TexteService = {
  titre: string;
  resume: string;
  description: string;
  publics: string[];
  preparer: string[];
  situations: string[];
  prestations: string[];
  note?: string;
};

type DonneesService = {
  slug: SlugService;
  icone: LucideIcon;
  photo: keyof Textes["images"];
  cadrage?: string;
};

export type Service = DonneesService & TexteService & { image: string; imageAlt: string };

/* Icônes, photos et ordre d'affichage ; les textes sont dans lib/contenu/textes/. */
export const donneesServices: DonneesService[] = [
  { slug: "immobilier", icone: Building2, photo: "tana-maisons" },
  { slug: "assistance-administrative", icone: FileText, photo: "tana-centre" },
  {
    slug: "transport-logistique",
    icone: Truck,
    photo: "route-baobabs",
    cadrage: "object-[50%_85%]",
  },
  { slug: "produits-locaux", icone: Sprout, photo: "recolte-riz" },
];

export const photo = (nom: keyof Textes["images"]) => `/images/mada/${nom}.jpg`;

/* Réunit les données communes et les textes d'une langue. */
export function assemblerServices(t: Pick<Textes, "services" | "images">): Service[] {
  return donneesServices.map((donnees) => ({
    ...donnees,
    ...t.services[donnees.slug],
    image: photo(donnees.photo),
    imageAlt: t.images[donnees.photo],
  }));
}
