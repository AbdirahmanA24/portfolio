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
      "Engineered a full-stack aviation platform using Next.js, FastAPI, and PostgreSQL, supporting flight schedules, disruption management, and simulated aircraft operations.",
      "Developed a Python delay-propagation engine that models cascading delays across aircraft rotations, calculates turnaround constraints, and identifies recovery opportunities.",
      "Implemented authenticated operator workflows and isolated guest simulations, with Docker and GitHub Actions supporting automated testing and deployment.",
    ],
    technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "Supabase", "React", "Docker", "GitHub Actions", "Tailwind CSS"],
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
      "Built a Python data-processing pipeline using Pandas and NumPy to clean and analyze 6,500+ NASA exoplanet records, identifying 39 candidates through Earth-like screening criteria.",
      "Developed a custom ranking approach using planetary radius and stellar insolation to compare candidates, with interactive visualizations built using Streamlit, Plotly, and Matplotlib.",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Streamlit", "Plotly", "Matplotlib"],
    links: {
      repository: "https://github.com/AbdirahmanA24/nasa-exoplanet-analysis",
      live: "https://exploringexoplanets.streamlit.app/",
    },
  },
};
