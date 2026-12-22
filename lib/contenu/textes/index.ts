import type { Langue } from "@/lib/i18n/langues";
import { en } from "./en";
import { fr, type Textes } from "./fr";
import { mg } from "./mg";

export type { Textes };

export const textes: Record<Langue, Textes> = { mg, fr, en };
