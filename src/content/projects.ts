export interface ProjectContent {
  name: string;
  description: string;
  motivation: string;
  features: readonly string[];
  technologies: readonly string[];
  links: { repository: string; live: string };
  media?: readonly { src: string; alt: string; caption: string; width: number; height: number }[];
}

export const projects: Record<string, ProjectContent> = {
  skyops: {
    name: "SkyOps — Aviation Operations Platform",
    description: "A full-stack aviation console for monitoring flight schedules, simulating disruptions, and comparing recovery options.",
    motivation: "I wanted to see how a delay on one leg affects the rest of an aircraft’s rotation, and where a schedule has enough buffer to recover.",
    features: [
      "Model cascading delays across connected flights and compare scheduled and projected times.",
      "Explore turnaround time, buffer absorption, and schedule adjustments in the guest simulation.",
    ],
    technologies: ["Python", "FastAPI", "Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"],
    links: {
      repository: "https://github.com/AbdirahmanA24/SkyOps",
      live: "https://sky-ops-six.vercel.app/",
    },
  },
  atlas: {
    name: "Atlas — Exoplanet Habitability Analysis",
    description: "An interactive analysis of NASA exoplanet data that screens and ranks candidates using planetary radius and stellar energy received.",
    motivation: "I wanted to know which known planets would stand out if I used a few measurable, Earth-like conditions as a starting point.",
    features: [
      "Cleaned and screened 6,500+ records, identifying 39 candidates under the chosen filters.",
      "Explore ranked results and visualizations in Streamlit. The ranking is a screening heuristic, and a high rank does not establish habitability.",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Streamlit"],
    links: {
      repository: "https://github.com/AbdirahmanA24/nasa-exoplanet-analysis",
      live: "https://exploringexoplanets.streamlit.app/",
    },
  },
};
