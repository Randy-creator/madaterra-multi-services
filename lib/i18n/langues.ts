/* Langues du site. Chaque page existe sous /mg, /fr et /en.
   Fichier sans dépendance : utilisable côté client, côté serveur et dans proxy.ts. */
export const langues = ["mg", "fr", "en"] as const;

export type Langue = (typeof langues)[number];

export const LANGUE_PAR_DEFAUT: Langue = "fr";
export const COOKIE_LANGUE = "langue";

export const nomsLangues: Record<Langue, string> = {
  mg: "Malagasy",
  fr: "Français",
  en: "English",
};

export const estLangue = (valeur: unknown): valeur is Langue =>
  langues.includes(valeur as Langue);

/* "/services" → "/mg/services". Les ancres ("#services") et liens externes restent tels quels. */
export function cheminLocalise(langue: Langue, href: string): string {
  if (!href.startsWith("/")) return href;
  return href === "/" ? `/${langue}` : `/${langue}${href}`;
}

/* "/mg/services" → "/services" */
export function sansLangue(chemin: string): string {
  const [, premier, ...reste] = chemin.split("/");
  return estLangue(premier) ? `/${reste.join("/")}` : chemin;
}
