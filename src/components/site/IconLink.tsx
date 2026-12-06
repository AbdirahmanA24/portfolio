import type { ReactNode } from "react";

interface IconLinkProps {
  href: string;
  label: string;
  children: ReactNode;
}

export function IconLink({ href, label, children }: IconLinkProps) {
  return (
    <a className="icon-link" href={href} aria-label={label}>
      <span aria-hidden="true">{children}</span>
    </a>
  );
}
