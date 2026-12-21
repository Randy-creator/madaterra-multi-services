import { Mail, MapPin, Phone } from "lucide-react";

export const site = {
  nom: "MADATERRA IMMO SERVICE & TRANSPORT",
  court: "MADATERRA",
  description:
    "Immobilier, démarches administratives, transport et produits locaux à Madagascar.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  adresse: "Lot AI 35 Bis Antanambao Ambohimangakely, Antananarivo 103",
  telephone: "À COMPLÉTER",
  email: "À COMPLÉTER",
} as const;

export const annee = new Date().getFullYear();

export const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;

export const coordonnees = [
  { libelle: "Adresse", valeur: site.adresse, icone: MapPin },
  { libelle: "Téléphone", valeur: site.telephone, icone: Phone },
  { libelle: "E-mail", valeur: site.email, icone: Mail },
] as const;
