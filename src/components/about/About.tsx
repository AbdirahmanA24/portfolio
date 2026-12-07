import Image from "next/image";
import { Container } from "@/components/site/Container";
import { experience } from "@/content/experience";
import { site } from "@/content/site";

export function About() {
  return (
    <Container className="pb-24 pt-[min(50svh,75vw)] tablet:pt-24">
      <div className="max-w-[42ch] space-y-12 [text-shadow:0_1px_4px_#020608] tablet:max-w-[min(48ch,42vw)]">
        <div>
          <h1 className="type-project-title">About me</h1>
          <p className="mt-5">{site.biography}</p>
        </div>
        <section className="scroll-reveal" aria-labelledby="education-title">
          <h2 id="education-title" className="type-preview-title">Education</h2>
          <div className="mt-4 flex items-center gap-4">
            <Image src="/media/umn-logo.webp" alt="" width={64} height={36} className="h-auto w-16 shrink-0" />
            <div>
              <p>{site.education.institution}</p>
              <p className="text-muted">{site.education.degree}</p>
              <p className="type-caption text-muted">{site.education.graduation}</p>
            </div>
          </div>
        </section>
        <section aria-labelledby="experience-title">
          <h2 id="experience-title" className="type-preview-title">Professional experience</h2>
          <ul className="mt-5 space-y-7">
            {experience.map(({ role, organization, dates, description }) => (
              <li key={organization} className="scroll-reveal">
                <h3 className="font-semibold">{role}</h3>
                <p className="type-caption text-link">{organization}</p>
                <p className="type-caption mt-1 text-muted">{dates}</p>
                <p className="mt-2">{description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Container>
  );
}
