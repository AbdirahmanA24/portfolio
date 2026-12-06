import type { ComponentPropsWithoutRef } from "react";
import { Container } from "./Container";

export function Section({ children, className = "", ...props }: ComponentPropsWithoutRef<"section">) {
  return (
    <section {...props} className={`site-section ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
