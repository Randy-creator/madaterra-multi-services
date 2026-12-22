import { notFound } from "next/navigation";

/* Toute adresse inconnue affiche la page 404 dans la langue du visiteur. */
export function generateStaticParams() {
  return [{ reste: ["introuvable"] }];
}

export default function PageInconnue() {
  notFound();
}
