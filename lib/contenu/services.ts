import type { LucideIcon } from "lucide-react";
import { Building2, FileText, Sprout, Truck } from "lucide-react";

export type Service = {
  slug: string;
  titre: string;
  resume: string;
  description: string;
  publics: string[];
  preparer: string[];
  situations: string[];
  icone: LucideIcon;
  image: string;
  imageAlt: string;
  cadrage?: string;
  prestations: string[];
  note?: string;
};

export const services: Service[] = [
  {
    slug: "immobilier",
    titre: "Agence immobilière",
    resume: "Achat, vente, location et gestion de biens.",
    description:
      "Que vous cherchiez un logement, souhaitiez vendre un terrain ou confier la gestion d'un bien, nous vous accompagnons de la recherche jusqu'à la remise des clés, avec une lecture locale du marché.",
    publics: ["Particuliers", "Propriétaires", "Entreprises"],
    preparer: [
      "Le type de bien recherché ou proposé",
      "La localisation souhaitée",
      "Votre calendrier",
    ],
    situations: [
      "Vous cherchez une maison ou un appartement à louer",
      "Vous souhaitez vendre un terrain ou une maison",
      "Vous vivez loin et voulez confier la gestion de votre bien",
    ],
    icone: Building2,
    image: "/images/mada/tana-maisons.jpg",
    imageAlt: "Maisons colorées à flanc de colline à Antananarivo",
    prestations: [
      "Achat et vente de biens",
      "Location et sous-location",
      "Gestion locative pour le compte de tiers",
      "Recherche de biens, de locataires et d'acquéreurs",
      "Conseil et assistance en immobilier",
    ],
  },
  {
    slug: "assistance-administrative",
    titre: "Assistance administrative",
    resume: "Vos dossiers et démarches, préparés et suivis.",
    description:
      "Les démarches prennent du temps et demandent de la rigueur. Nous préparons vos dossiers, vérifions les pièces et assurons le suivi auprès des administrations pour que vous puissiez avancer sereinement.",
    publics: ["Particuliers", "Entreprises", "Organismes"],
    preparer: [
      "La démarche concernée",
      "Les documents déjà en votre possession",
      "L'échéance à respecter, s'il y en a une",
    ],
    situations: [
      "Vous devez constituer un dossier complet sans savoir par où commencer",
      "Votre entreprise a besoin d'un suivi régulier de ses démarches",
      "Vous ne pouvez pas vous déplacer auprès des administrations",
    ],
    icone: FileText,
    image: "/images/mada/tana-centre.jpg",
    imageAlt: "Centre-ville d'Antananarivo et son clocher",
    prestations: [
      "Préparation et constitution de dossiers",
      "Traitement et suivi des dossiers",
      "Accompagnement auprès des administrations et organismes",
      "Pour les particuliers, entreprises et organismes",
    ],
    note: "Hors activités réglementées soumises à une autorisation spécifique.",
  },
  {
    slug: "transport-logistique",
    titre: "Transport et logistique",
    resume: "Marchandises et personnes, sur la route.",
    description:
      "Acheminer des marchandises, organiser un déplacement ou louer un véhicule : nous planifions le trajet, coordonnons les étapes et vous tenons informé jusqu'à l'arrivée.",
    publics: ["Particuliers", "Entreprises", "Commerçants"],
    preparer: [
      "Le point de départ et la destination",
      "La nature et le volume du chargement",
      "La date souhaitée",
    ],
    situations: [
      "Vous devez acheminer de la marchandise vers une autre ville",
      "Vous organisez le déplacement d'un groupe",
      "Vous avez besoin d'un véhicule pour une période donnée",
    ],
    icone: Truck,
    image: "/images/mada/route-baobabs.jpg",
    imageAlt: "Véhicule sur une piste bordée de baobabs",
    cadrage: "object-[50%_85%]",
    prestations: [
      "Transport routier de marchandises",
      "Transport de personnes",
      "Commissionnaire de transport",
      "Location de véhicules",
    ],
  },
  {
    slug: "produits-locaux",
    titre: "Produits locaux",
    resume: "De la collecte à la livraison aux professionnels.",
    description:
      "Nous travaillons avec des producteurs et artisans pour collecter, stocker et distribuer des produits locaux auprès des professionnels, en valorisant les circuits courts.",
    publics: ["Entreprises", "Restaurants", "Supermarchés"],
    preparer: [
      "Les produits recherchés",
      "Les quantités et la fréquence",
      "Le lieu de livraison",
    ],
    situations: [
      "Votre restaurant cherche un approvisionnement local régulier",
      "Votre magasin souhaite référencer des produits d'ici",
      "Vous produisez et cherchez des débouchés pour vos récoltes",
    ],
    icone: Sprout,
    image: "/images/mada/recolte-riz.jpg",
    imageAlt: "Récolte du riz dans une rizière près d'Antananarivo",
    prestations: [
      "Collecte et achat de produits agricoles et artisanaux",
      "Stockage et distribution",
      "Mise en relation avec les marchés",
      "Approvisionnement des entreprises, restaurants et supermarchés",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
