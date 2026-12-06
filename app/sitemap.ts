import { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { site } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicRoutes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/pricing",
    "/contact",
    "/shop",
    ...services.map(({ slug }) => `/services/${slug}`),
    ...projects.map(({ slug }) => `/portfolio/${slug}`),
  ];

  return publicRoutes.map((route) => ({
    url: new URL(route, site.url).toString(),
  }));
}