import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/portfolio", "/about", "/contact", "/privacy"].map((path) => ({ url: SITE + path, lastModified: "2026-12-27" }));
}
