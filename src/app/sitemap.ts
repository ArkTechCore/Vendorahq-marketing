
import type { MetadataRoute } from "next";

const baseUrl = "https://syncoranyc.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about",
    "/founder",
    "/founder/resume",
    "/products/pos",
    "/products/kiosk",
    "/products/loyalty",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
  }));
}
