"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Textes } from "@/lib/contenu/textes";
import type { Langue } from "@/lib/i18n/langues";

type ContexteLangue = { langue: Langue; communs: Textes["communs"] };

const Contexte = createContext<ContexteLangue | null>(null);

/* Donne la langue en cours et les petits textes partagés aux composants client. */
export default function LangueProvider({
  langue,
  communs,
  children,
}: ContexteLangue & { children: ReactNode }) {
  return <Contexte value={{ langue, communs }}>{children}</Contexte>;
}

export function useLangue(): ContexteLangue {
  const contexte = useContext(Contexte);
  if (!contexte) throw new Error("useLangue doit être utilisé dans LangueProvider.");
  return contexte;
}
