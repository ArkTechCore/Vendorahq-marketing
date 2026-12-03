import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: "https://syncoranyc.com/sitemap.xml",
    host: "https://syncoranyc.com",
  };
}
