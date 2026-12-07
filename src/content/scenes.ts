export type SceneRoute = "/" | "/about" | "/projects";

export interface Scene {
  image: string;
  focalPoint: string;
  video?: string;
}

export const scenes: Record<SceneRoute, Scene> = {
  "/": { image: "/media/lighthouse.webp", focalPoint: "71% center" },
  "/about": { image: "/media/about-ice.webp", focalPoint: "right center" },
  "/projects": { image: "/media/iceberg.webp", focalPoint: "89% center" },
};
