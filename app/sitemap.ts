import type { MetadataRoute } from "next";
import { donneesServices } from "@/lib/contenu/services";
import { site } from "@/lib/contenu/site";
import { cheminLocalise, langues } from "@/lib/i18n/langues";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/services",
    "/a-propos",
    "/contact",
    "/devis",
    "/mentions-legales",
    ...donneesServices.map((service) => `/services/${service.slug}`),
  ];

  return routes.flatMap((route) => {
    const adresses = Object.fromEntries(
      langues.map((langue) => [langue, `${site.url}${cheminLocalise(langue, route)}`]),
    );
    return Object.values(adresses).map((url) => ({
      url,
      changeFrequency: "monthly" as const,
      priority: route === "/" ? 1 : 0.7,
      alternates: { languages: adresses },
    }));
  });
}
