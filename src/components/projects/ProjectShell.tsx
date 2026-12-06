import { Section } from "@/components/site/Section";
import type { ProjectContent } from "@/content/projects";

export function ProjectShell({ project }: { project: ProjectContent }) {
  return (
    <Section>
      <h1 className="type-project-title">{project.name}</h1>
    </Section>
  );
}
