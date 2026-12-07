import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/metadata";
import { scenes } from "@/content/scenes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl;
  return base ? Object.keys(scenes).map((route) => ({ url: new URL(route, base).href })) : [];
}
