import { Ear, FileSearch, Handshake } from "lucide-react";

/* Les textes sont dans lib/contenu/textes/. */
export const etapesMethode = [
  { cle: "ecoute", icone: Ear },
  { cle: "proposition", icone: FileSearch },
  { cle: "suivi", icone: Handshake },
] as const;
