import { site } from "@/content/site";
import { Container } from "./Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule py-6">
      <Container className="type-caption text-muted">{site.name}</Container>
    </footer>
  );
}
