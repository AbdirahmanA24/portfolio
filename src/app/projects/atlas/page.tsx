import type { Metadata } from "next";
import { ProjectShell } from "@/components/projects/ProjectShell";
import { projects } from "@/content/projects";

const project = projects.atlas;

export const metadata: Metadata = {
  title: project.name,
  description: project.description,
};

export default function AtlasPage() {
  return <ProjectShell project={project} />;
}
