import { MetadataRoute } from "next";
import { site } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/cart", "/checkout", "/cancel", "/success"],
    },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}