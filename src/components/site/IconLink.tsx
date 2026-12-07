import type { ReactNode } from "react";

interface IconLinkProps {
  href: string;
  label: string;
  children: ReactNode;
}

export function IconLink({ href, label, children }: IconLinkProps) {
  const external = /^https?:\/\//i.test(href);
  return (
    <a className="icon-link" href={href} aria-label={external ? `${label} (new tab)` : label}
      target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
      <span aria-hidden="true">{children}</span>
    </a>
  );
}
