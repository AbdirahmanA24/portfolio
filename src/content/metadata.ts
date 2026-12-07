import type { Metadata } from "next";
import type { SceneRoute } from "./scenes";
import { site } from "./site";

export const siteUrl = (() => {
  const configured = process.env.PORTFOLIO_SITE_URL;
  if (!configured) return undefined;
  const url = new URL(configured);
  if (!["http:", "https:"].includes(url.protocol) || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("PORTFOLIO_SITE_URL must be an HTTP(S) origin, without a path or credentials.");
  }
  return new URL(url.origin);
})();

const descriptions: Record<SceneRoute, string> = {
  "/": "Abdirahman Ahmed builds software at the intersection of applied AI, full-stack development, and data engineering.",
  "/about": "Meet Abdirahman Ahmed, a University of Minnesota computer science student interested in applied AI and data-driven software.",
  "/projects": "Explore SkyOps, an aviation disruption simulator, and Atlas, an interactive analysis of NASA exoplanet data.",
};

export function pageMetadata(route: SceneRoute, title?: string): Metadata {
  const name = title ? `${title} | ${site.name}` : site.name;
  const description = descriptions[route];
  const canonical = siteUrl && new URL(route, siteUrl);
  const socialImage = siteUrl && new URL("/media/portfolio-social.jpg", siteUrl);

  return {
    title: title ?? site.name,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "website",
      siteName: site.name,
      title: name,
      description,
      url: canonical,
      images: socialImage ? [{ url: socialImage, width: 1200, height: 630, alt: `${site.name} over a foggy lighthouse seascape` }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: name,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}
