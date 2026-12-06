import type { Metadata } from "next";
import { ProjectShell } from "@/components/projects/ProjectShell";
import { projects } from "@/content/projects";

const project = projects.skyops;

export const metadata: Metadata = {
  title: project.name,
  description: project.description,
};

export default function SkyOpsPage() {
  return <ProjectShell project={project} />;
}
