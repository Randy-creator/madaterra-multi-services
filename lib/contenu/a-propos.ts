import { Compass, Eye, Leaf, MessagesSquare, ShieldCheck, Target } from "lucide-react";

/* Icônes, photos et ordre d'affichage ; les textes sont dans lib/contenu/textes/. */
export const engagements = [
  { cle: "mission", icone: Target },
  { cle: "vision", icone: Eye },
] as const;

export const sensDuNom = [
  { cle: "mada", lettre: "M", couleur: "text-foret" },
  { cle: "terra", lettre: "T", couleur: "text-argile" },
  { cle: "ensemble", lettre: "+", couleur: "text-encre" },
] as const;

export const valeurs = [
  { cle: "proximite", icone: Compass },
  { cle: "clarte", icone: MessagesSquare },
  { cle: "fiabilite", icone: ShieldCheck },
  { cle: "circuitsCourts", icone: Leaf },
] as const;

export const galerie = [
  { cle: "hautes-terres", classe: "col-span-2 row-span-2", cadrage: "" },
  { cle: "tana-maisons", classe: "", cadrage: "" },
  { cle: "riz", classe: "", cadrage: "" },
  {
    cle: "route-baobabs",
    classe: "col-span-2 md:col-span-1",
    cadrage: "object-[50%_80%]",
  },
  { cle: "tana-centre", classe: "col-span-2 md:col-span-1", cadrage: "" },
] as const;
