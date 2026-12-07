import { pageMetadata } from "@/content/metadata";
import { site } from "@/content/site";
import { Hero } from "@/components/home/Hero";
import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Container";
import { PageScene } from "@/components/site/PageScene";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <PageScene route="/">
      <Hero />
      <section id="introduction" aria-labelledby="intro-title" className="site-section min-h-[55svh]">
        <Container>
          <h2 id="intro-title" className="type-section-title">{site.introductionTitle}</h2>
          <p className="scroll-reveal mt-5 max-w-[48ch] text-muted">
            {site.introduction}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ActionLink href="/about" variant="secondary">More about me</ActionLink>
            <ActionLink href="/projects" variant="secondary">Explore SkyOps and Atlas</ActionLink>
          </div>
        </Container>
      </section>
    </PageScene>
  );
}
