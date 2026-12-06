import { Section } from "@/components/site/Section";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <Section>
      <h1 className="type-home-title">{site.name}</h1>
    </Section>
  );
}
