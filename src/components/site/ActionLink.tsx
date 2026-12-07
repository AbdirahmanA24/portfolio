import Link from "next/link";
import type { ComponentProps } from "react";

type ActionLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "plain";
};

export function ActionLink({ variant = "plain", className = "", href, ...props }: ActionLinkProps) {
  const external = typeof href === "string" && /^https?:\/\//i.test(href);
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer", prefetch: false as const } : {};
  return <Link {...props} {...externalProps} href={href} className={`action-link action-link--${variant} type-action ${className}`} />;
}
