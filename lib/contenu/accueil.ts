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

export const reperes = [
  { chiffre: "4", texte: "métiers complémentaires" },
  { chiffre: "1", texte: "interlocuteur pour tout votre projet" },
  { chiffre: "3", texte: "étapes claires : écoute, proposition, suivi" },
];

export const atouts = [
  {
    icone: HeartHandshake,
    titre: "Un seul interlocuteur",
    texte: "Plusieurs besoins, une même équipe qui connaît votre dossier de bout en bout.",
  },
  {
    icone: Compass,
    titre: "Une équipe locale",
    texte: "Basée à Ambohimangakely, au plus près du terrain, des acteurs et des usages.",
  },
  {
    icone: MessagesSquare,
    titre: "Des démarches claires",
    texte: "Chaque étape est expliquée simplement, sans jargon ni mauvaise surprise.",
  },
  {
    icone: Route,
    titre: "Un suivi constant",
    texte: "Vous savez où en est votre demande, du premier échange jusqu'à la fin.",
  },
];

export const publics = [
  { icone: User, titre: "Particuliers", texte: "Un logement, un dossier, un déplacement." },
  { icone: KeyRound, titre: "Propriétaires", texte: "Vendre, louer ou confier la gestion d'un bien." },
  { icone: Building2, titre: "Entreprises", texte: "Démarches, transport de marchandises, approvisionnement." },
  { icone: Landmark, titre: "Organismes", texte: "Constitution et suivi de dossiers administratifs." },
  { icone: UtensilsCrossed, titre: "Restaurants", texte: "Des produits locaux livrés régulièrement." },
  { icone: ShoppingCart, titre: "Supermarchés", texte: "Des produits d'ici pour vos rayons." },
];
