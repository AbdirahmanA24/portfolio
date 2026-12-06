import Link from "next/link";
import type { ComponentProps } from "react";

type ActionLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "plain";
};

export function ActionLink({ variant = "plain", className = "", ...props }: ActionLinkProps) {
  return <Link {...props} className={`action-link action-link--${variant} type-action ${className}`} />;
}
