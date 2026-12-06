export interface SiteContent {
  name: string;
  tagline: string;
  education: { institution: string; degree: string };
  socialLinks: Partial<Record<"github" | "linkedin" | "email", string>>;
}

export const site: SiteContent = {
  name: "Abdirahman Ahmed",
  tagline: "Applied AI, full-stack software, and data engineering",
  education: {
    institution: "University of Minnesota – Twin Cities",
    degree: "B.S. in Computer Science",
  },
  socialLinks: {},
};
