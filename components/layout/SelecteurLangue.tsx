"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLangue } from "@/components/layout/LangueProvider";
import {
  COOKIE_LANGUE,
  cheminLocalise,
  langues,
  nomsLangues,
  sansLangue,
  type Langue,
} from "@/lib/i18n/langues";

/* Le choix est retenu un an : proxy.ts l'utilise pour les adresses sans langue. */
function retenirLangue(langue: Langue) {
  document.cookie = `${COOKIE_LANGUE}=${langue}; path=/; max-age=31536000; samesite=lax`;
}

type SelecteurLangueProps = {
  libelle: string;
  /** "code" : MG · FR · EN ; "nom" : Malagasy · Français · English. */
  variante?: "code" | "nom";
  className?: string;
};

/* Mène à la même page dans une autre langue. */
export default function SelecteurLangue({
  libelle,
  variante = "code",
  className = "",
}: SelecteurLangueProps) {
  const { langue: active } = useLangue();
  const chemin = sansLangue(usePathname());

  return (
    <nav aria-label={libelle} className={className}>
      <ul className={`selecteur-langue selecteur-langue-${variante}`}>
        {langues.map((langue) => (
          <li key={langue}>
            <Link
              href={cheminLocalise(langue, chemin)}
              prefetch={false}
              hrefLang={langue}
              lang={langue}
              aria-label={nomsLangues[langue]}
              aria-current={langue === active ? "true" : undefined}
              onClick={() => retenirLangue(langue)}
            >
              {variante === "code" ? langue.toUpperCase() : nomsLangues[langue]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
