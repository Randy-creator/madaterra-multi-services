import { headers } from "next/headers";

import { textes } from "@/lib/contenu/textes";
import type { EtatFormulaire } from "@/lib/formulaires/etat";
import { LANGUE_PAR_DEFAUT, estLangue, type Langue } from "@/lib/i18n/langues";

export type { EtatFormulaire };

export const EMAIL_VALIDE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function lireChamp(formData: FormData, nom: string, max = 3000): string {
  const valeur = formData.get(nom);
  return typeof valeur === "string" ? valeur.trim().slice(0, max) : "";
}

/* Langue de la page d'où vient le formulaire (champ caché de ChampsCaches). */
export function lireLangue(formData: FormData): Langue {
  const langue = lireChamp(formData, "langue", 5);
  return estLangue(langue) ? langue : LANGUE_PAR_DEFAUT;
}

/* Libellé correspondant à la valeur d'une liste, ou "" si la valeur n'en fait pas partie. */
export function libelle(options: Record<string, string>, valeur: string): string {
  return Object.hasOwn(options, valeur) ? options[valeur] : "";
}

/* Nom d'un service (ou « Plusieurs services », « Autre demande ») dans une langue. */
export function libelleService(langue: Langue, valeur: string): string {
  const { services, formulaireDevis } = textes[langue];
  const titres = Object.entries(services).map(([slug, service]) => [slug, service.titre]);
  return libelle({ ...Object.fromEntries(titres), ...formulaireDevis.autresServices }, valeur);
}

const DELAI_MINIMUM_MS = 3000;
const FENETRE_MS = 10 * 60 * 1000;
const ENVOIS_MAX = 5;
const envoisRecents = new Map<string, number[]>();

/* Renvoie true si la soumission ressemble à un robot (champ piège rempli
   ou formulaire envoyé en moins de 3 secondes). */
export function estUnRobot(formData: FormData): boolean {
  if (lireChamp(formData, "site_web")) return true;
  const debut = Number(lireChamp(formData, "debut"));
  return Number.isFinite(debut) && debut > 0 && Date.now() - debut < DELAI_MINIMUM_MS;
}

/* Limite simple : 5 envois par adresse IP toutes les 10 minutes (par instance serveur). */
export async function tropDEnvois(): Promise<boolean> {
  const entetes = await headers();
  const ip =
    entetes.get("x-forwarded-for")?.split(",")[0]?.trim() || entetes.get("x-real-ip") || "inconnue";
  const maintenant = Date.now();
  const recents = (envoisRecents.get(ip) ?? []).filter((t) => maintenant - t < FENETRE_MS);
  if (recents.length >= ENVOIS_MAX) {
    envoisRecents.set(ip, recents);
    return true;
  }
  recents.push(maintenant);
  envoisRecents.set(ip, recents);
  if (envoisRecents.size > 5000) envoisRecents.clear();
  return false;
}

/* Référence lisible pour un devis : MT-AAAAMMJJ-XXXX */
export function referenceDevis(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffixe = "";
  for (const octet of crypto.getRandomValues(new Uint8Array(4))) {
    suffixe += alphabet[octet % alphabet.length];
  }
  return `MT-${date}-${suffixe}`;
}

export const reussite = (message: string, reference?: string): EtatFormulaire => ({
  statut: "envoye",
  message,
  erreurs: {},
  valeurs: {},
  reference,
});

export const echec = (
  message: string,
  valeurs: Record<string, string>,
  erreurs: Record<string, string> = {},
): EtatFormulaire => ({ statut: "erreur", message, erreurs, valeurs });
