import type { LucideIcon } from "lucide-react";
import { Building2, FileText, Sprout, Truck } from "lucide-react";

export type Service = {
  slug: string;
  titre: string;
  resume: string;
  icone: LucideIcon;
  image: string;
  imageAlt: string;
  prestations: string[];
  note?: string;
};

export const services: Service[] = [
  {
    slug: "immobilier",
    titre: "Agence immobilière",
    resume: "Achat, vente, location et gestion de biens.",
    icone: Building2,
    image: "/images/immobilier.jpg",
    imageAlt: "Maison entourée de verdure à Madagascar",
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
    icone: FileText,
    image: "/images/administratif.jpg",
    imageAlt: "Documents administratifs organisés sur un bureau",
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
    icone: Truck,
    image: "/images/transport.jpg",
    imageAlt: "Route traversant un paysage de campagne",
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
    icone: Sprout,
    image: "/images/produits.jpg",
    imageAlt: "Produits agricoles locaux frais",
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
