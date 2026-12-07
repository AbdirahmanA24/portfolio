import { ActionLink } from "./ActionLink";
import { Container } from "./Container";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
] as const;

export type PrimaryRoute = (typeof links)[number]["href"];

export function SiteHeader({ current }: { current: PrimaryRoute }) {
  return (
    <header>
      <Container>
        <nav aria-label="Main navigation" className="flex min-h-16 flex-wrap items-center justify-center gap-1 tablet:justify-end tablet:gap-4">
          {links.map(({ href, label }) => (
            <ActionLink key={href} href={href} aria-current={current === href ? "page" : undefined}>
              {label}
            </ActionLink>
          ))}
        </nav>
      </Container>
    </header>
  );
}
