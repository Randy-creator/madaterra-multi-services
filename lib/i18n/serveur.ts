import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { assemblerServices } from "@/lib/contenu/services";
import { textes } from "@/lib/contenu/textes";
import { cheminLocalise, estLangue, langues, type Langue } from "@/lib/i18n/langues";

/* Composants serveur uniquement (ni composants client, ni Server Actions). */
export async function getLangue(): Promise<Langue> {
  const langue = await lang();
  if (!estLangue(langue)) notFound();
  return langue;
}

export async function getTextes() {
  return textes[await getLangue()];
}

export async function getServices() {
  return assemblerServices(await getTextes());
}

/* Titre, description et liens vers les versions de la page dans les autres langues. */
export async function metadonnees(
  chemin: string,
  { titre, description }: { titre?: string; description: string },
): Promise<Metadata> {
  const langue = await getLangue();
  return {
    title: titre,
    description,
    alternates: {
      canonical: cheminLocalise(langue, chemin),
      languages: {
        ...Object.fromEntries(langues.map((l) => [l, cheminLocalise(l, chemin)])),
        "x-default": chemin,
      },
    },
  };
}
