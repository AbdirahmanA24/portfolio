import Image from "next/image";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Container";
import { projects } from "@/content/projects";

export function ProjectList() {
  return (
    <Container className="pb-24 pt-20 tablet:pt-24">
      <h1 className="type-project-title">Projects</h1>
      <div className="mt-10 max-w-[62ch] space-y-14">
        {Object.entries(projects).map(([slug, project]) => (
          <article key={slug} aria-labelledby={`${slug}-title`} className="scroll-reveal border-t border-rule pt-6">
            <h2 id={`${slug}-title`} className="type-preview-title">{project.name}</h2>
            <p className="mt-3">{project.description}</p>
            <p className="mt-3 text-muted">{project.motivation}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <ul className="type-caption mt-5 flex flex-wrap gap-x-4 gap-y-2 text-link" aria-label="Technologies">
              {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <ActionLink href={project.links.live} variant="primary" aria-label={`Open ${project.name} live application (new tab)`}>Live application</ActionLink>
              <ActionLink href={project.links.repository} variant="secondary" aria-label={`Open ${project.name} GitHub repository (new tab)`}>GitHub</ActionLink>
            </div>
            {project.media?.map(({ src, alt, caption, width, height }) => (
              <figure key={src} className="mt-6">
                <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 560px, 90vw" className="h-auto w-full" />
                <figcaption className="type-caption mt-2 text-muted">{caption}</figcaption>
              </figure>
            ))}
          </article>
        ))}
      </div>
    </Container>
  );
}
