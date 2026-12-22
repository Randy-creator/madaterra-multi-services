import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_LANGUE, LANGUE_PAR_DEFAUT, estLangue, type Langue } from "@/lib/i18n/langues";

/* Langue choisie avec le sélecteur, sinon celle du navigateur, sinon le français. */
function languePreferee(request: NextRequest): Langue {
  const choisie = request.cookies.get(COOKIE_LANGUE)?.value;
  if (estLangue(choisie)) return choisie;

  const acceptees = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((entree) => {
      const [code, ...options] = entree.trim().split(";");
      const q = options.find((option) => option.trim().startsWith("q="));
      return { code: code.toLowerCase().split("-")[0], poids: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter(({ poids }) => poids > 0)
    .sort((a, b) => b.poids - a.poids);

  return acceptees.map(({ code }) => code).find(estLangue) ?? LANGUE_PAR_DEFAUT;
}

/* Adresse sans langue (/services) : redirection vers la version traduite (/fr/services). */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (estLangue(pathname.split("/")[1])) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${languePreferee(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Tout sauf les fichiers internes de Next.js et les fichiers avec extension (images, sitemap.xml…).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
