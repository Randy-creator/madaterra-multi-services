import { Compass, Eye, Leaf, MessagesSquare, ShieldCheck, Target } from "lucide-react";
import { site } from "@/lib/contenu/site";

export const engagements = [
  {
    icone: Target,
    titre: "Notre mission",
    texte:
      "Accompagner chaque client avec une seule équipe pour des besoins variés : trouver un bien, mener une démarche, transporter, s'approvisionner.",
  },
  {
    icone: Eye,
    titre: "Notre vision",
    texte:
      "Être, à Madagascar comme à l'étranger, un partenaire de confiance qui rend les démarches plus simples et valorise ce que l'île produit.",
  },
];

export const sensDuNom = [
  {
    lettre: "M",
    titre: "Mada",
    couleur: "text-foret",
    texte: "Pour Madagascar, l'île où nous vivons, travaillons et construisons nos relations.",
  },
  {
    lettre: "T",
    titre: "Terra",
    couleur: "text-argile",
    texte: "Pour la terre : les maisons qu'on y bâtit, les routes qui la traversent et ce qu'elle produit.",
  },
  {
    lettre: "+",
    titre: "Ensemble",
    couleur: "text-encre",
    texte: "Un attachement : Madagascar, ses biens, ses démarches et ses produits, au service de vos projets.",
  },
];

export const valeurs = [
  {
    icone: Compass,
    titre: "Proximité",
    texte:
      "Basés à Ambohimangakely, nous connaissons le terrain, ses acteurs et ses réalités. C'est ce qui nous permet de vous orienter juste.",
  },
  {
    icone: MessagesSquare,
    titre: "Clarté",
    texte:
      "Nous expliquons les étapes, les délais et les informations nécessaires. Vous savez toujours ce qui se passe et pourquoi.",
  },
  {
    icone: ShieldCheck,
    titre: "Fiabilité",
    texte:
      "Ce qui est convenu est suivi. Un même interlocuteur garde le fil de votre demande, du premier échange à la fin.",
  },
  {
    icone: Leaf,
    titre: "Circuits courts",
    texte:
      "Nous valorisons la collecte et la distribution de produits locaux, au plus près des producteurs et des artisans.",
  },
];

type Photo = { image: string; alt: string; legende: string; classe: string; cadrage?: string };

export const galerie: Photo[] = [
  {
    image: "/images/mada/hautes-terres.jpg",
    alt: "Village et maisons de briques dans les hautes terres malgaches",
    legende: "Les hautes terres",
    classe: "col-span-2 row-span-2",
  },
  {
    image: "/images/mada/tana-maisons.jpg",
    alt: "Maisons colorées sur les collines d'Antananarivo",
    legende: "Antananarivo",
    classe: "",
  },
  {
    image: "/images/mada/riz.jpg",
    alt: "Épis de riz mûrs dans une rizière",
    legende: "Les rizières",
    classe: "",
  },
  {
    image: "/images/mada/route-baobabs.jpg",
    alt: "Piste bordée de baobabs",
    legende: "Les routes de l'île",
    classe: "col-span-2 md:col-span-1",
    cadrage: "object-[50%_80%]",
  },
  {
    image: "/images/mada/tana-centre.jpg",
    alt: "Centre-ville d'Antananarivo et son clocher",
    legende: "Le cœur de la capitale",
    classe: "col-span-2 md:col-span-1",
  },
];

export const identite: [string, string][] = [
  ["Forme juridique", "Société à responsabilité limitée (SARL)"],
  ["Siège social", site.adresse],
  ["Champ d'action", "Madagascar et l'étranger"],
  ["Métiers", "Immobilier · Assistance administrative · Transport · Produits locaux"],
];
