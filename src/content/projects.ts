export interface ProjectContent {
  name: string;
  description: string;
  technologies: readonly string[];
  links: { repository?: string; live?: string };
  media: readonly { src: string; alt: string; caption?: string }[];
}

export type ProjectSlug = "skyops" | "atlas";

export const projects: Record<ProjectSlug, ProjectContent> = {
  skyops: {
    name: "SkyOps — Aviation Operations Platform",
    description: "A full-stack platform focused on flight disruptions, aviation weather and operational intelligence.",
    technologies: ["Python", "FastAPI", "Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"],
    links: {},
    media: [],
  },
  atlas: {
    name: "Atlas — Exoplanet Habitability Analysis",
    description: "Uses NASA exoplanet data to screen and rank candidates based on physical and environmental characteristics.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Streamlit"],
    links: {},
    media: [],
  },
};
