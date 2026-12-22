import { Clock3, FileText, MessagesSquare } from "lucide-react";

/* Les textes sont dans lib/contenu/textes/. */
export const suiteDemande = [
  { cle: "etude", icone: FileText },
  { cle: "contact", icone: MessagesSquare },
  { cle: "proposition", icone: Clock3 },
] as const;
