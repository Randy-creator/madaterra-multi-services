import { Mail, MapPin, Phone } from "lucide-react";

export const site = {
  nom: "MADATERRA IMMO SERVICE & TRANSPORT",
  court: "MADATERRA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  adresse: "Lot AI 35 Bis Antanambao Ambohimangakely, Antananarivo 103",
  telephone: "033 07 190 87",
  email: "sedranonja@gmail.com",
} as const;

export const annee = new Date().getFullYear();

/* Les libellés sont dans lib/contenu/textes/. */
export const navigation = [
  { href: "/", cle: "accueil" },
  { href: "/services", cle: "services" },
  { href: "/a-propos", cle: "aPropos" },
  { href: "/contact", cle: "contact" },
] as const;

export const coordonnees = [
  { cle: "adresse", valeur: site.adresse, icone: MapPin },
  { cle: "telephone", valeur: site.telephone, icone: Phone },
  { cle: "email", valeur: site.email, icone: Mail },
] as const;
