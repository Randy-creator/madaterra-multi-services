import type { MetadataRoute } from "next";
import { services } from "@/lib/contenu/services";
import { site } from "@/lib/contenu/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/a-propos",
    "/contact",
    "/devis",
    "/mentions-legales",
    ...services.map((service) => `/services/${service.slug}`),
  ];

  return routes.map((route) => ({
    url: `${site.url}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
