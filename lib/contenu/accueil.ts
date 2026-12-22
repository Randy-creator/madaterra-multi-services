import {
  Building2,
  Compass,
  HeartHandshake,
  KeyRound,
  Landmark,
  MessagesSquare,
  Route,
  ShoppingCart,
  User,
  UtensilsCrossed,
} from "lucide-react";

/* Icônes et ordre d'affichage ; les textes sont dans lib/contenu/textes/. */
export const reperes = [
  { cle: "metiers", chiffre: "4" },
  { cle: "interlocuteur", chiffre: "1" },
  { cle: "etapes", chiffre: "3" },
] as const;

export const atouts = [
  { cle: "interlocuteur", icone: HeartHandshake },
  { cle: "equipe", icone: Compass },
  { cle: "demarches", icone: MessagesSquare },
  { cle: "suivi", icone: Route },
] as const;

export const publics = [
  { cle: "particuliers", icone: User },
  { cle: "proprietaires", icone: KeyRound },
  { cle: "entreprises", icone: Building2 },
  { cle: "organismes", icone: Landmark },
  { cle: "restaurants", icone: UtensilsCrossed },
  { cle: "supermarches", icone: ShoppingCart },
] as const;
