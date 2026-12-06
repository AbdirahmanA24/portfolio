# Portfolio development instructions

## Scope and approval

- Read [DESIGN.md](DESIGN.md) before implementation. It is the primary source of truth for design and architecture.
- Follow its eight implementation phases in order. Complete only the phase the user requests, then wait for explicit approval before starting the next one.
- Edit DESIGN.md only with explicit approval.

## Implementation

- Preserve the cinematic maritime aesthetic, typography, palette, spacing, and layouts in DESIGN.md. Avoid generic UI patterns that conflict with the design.
- Use Next.js App Router, React, TypeScript, and Tailwind CSS. Establish the static experience first. Introduce Motion / Framer Motion in Phase 6 for interactive animation and transitions.
- Prefer Server Components. Use Client Components where browser APIs, client state, or interaction require them.
- Keep components modular and reusable, and keep site and project content typed and local. Avoid unnecessary dependencies, backend infrastructure, and abstractions.
- Verify personal details, project features, accomplishments, and external links before publishing them. Use clearly marked editorial placeholders for missing information and render only verified links.
- Preserve responsive layouts, keyboard access, visible focus, contrast, reduced-motion support, static fallbacks, and the performance targets in DESIGN.md.

## Phase handoff

- Run relevant lint, type-checking, and production build checks after implementation. Report any check that could not run and why.
- Summarize changes, unresolved issues, and test results at the end of each phase. Stop for approval.