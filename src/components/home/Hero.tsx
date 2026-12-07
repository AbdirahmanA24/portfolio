import { ActionLink } from "@/components/site/ActionLink";
import { Container } from "@/components/site/Container";
import { site } from "@/content/site";
import { SocialLinks } from "./SocialLinks";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <Container>
        <h1 id="home-title" className={`type-home-title ${styles.name}`}>{site.name}</h1>
        <p className="mt-4 max-w-[34ch]">{site.tagline}</p>
        <SocialLinks />
        <ActionLink href="#introduction" className="mt-6 !px-0">
          Explore <span className="scroll-cue ml-2 inline-block" aria-hidden="true">↓</span>
        </ActionLink>
      </Container>
    </section>
  );
}
