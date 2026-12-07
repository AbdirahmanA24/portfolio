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

## Git workflow

- Inspect git status before beginning work and preserve unrelated changes.
- Run relevant lint, type-checking, and production build checks after each phase. Resolve blocking errors before committing.
- Stage all relevant implementation files and create a descriptive commit after successfully completing each phase.
- Keep secrets, installed dependencies, build artifacts, and unrelated changes out of commits.
- Leave pushing to GitHub to the user.
- Report the commit hash, commit message, verification results, and working tree status.

## Phase handoff

- Run relevant lint, type-checking, and production build checks after implementation. Report any check that could not run and why.
- Summarize changes, unresolved issues, and test results at the end of each phase. Stop for approval.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
