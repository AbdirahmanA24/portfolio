import { pageMetadata } from "@/content/metadata";
import { ProjectList } from "@/components/projects/ProjectList";
import { PageScene } from "@/components/site/PageScene";

export const metadata = pageMetadata("/projects", "Projects");

export default function ProjectsPage() {
  return <PageScene route="/projects"><ProjectList /></PageScene>;
}
