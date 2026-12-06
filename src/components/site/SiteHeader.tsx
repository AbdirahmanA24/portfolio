import { ActionLink } from "./ActionLink";
import { Container } from "./Container";

export function SiteHeader() {
  return (
    <header className="border-b border-rule">
      <Container className="flex min-h-16 items-center justify-between">
        <ActionLink href="/" aria-label="Abdirahman Ahmed, home">AA</ActionLink>
      </Container>
    </header>
  );
}
