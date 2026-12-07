# Abdirahman Ahmed — Portfolio Design

Proposed for approval · December 6, 2026

## 1. Vision

Build a cinematic maritime portfolio for Abdirahman Ahmed, a B.S. Computer Science student at the University of Minnesota – Twin Cities pursuing AI, software, and data engineering. A visitor should immediately know whose site this is, what he builds, and how to reach him. Recruiters can scan two flagship projects quickly. Engineers can follow each project from motivation to architecture and see evidence from the actual application.

## 2. Reference analysis

Images are numbered in the order supplied. They establish the art direction. The static foundation uses original scenic assets inspired by these references.

| Reference | Composition and lighting | Design implication |
| --- | --- | --- |
| 1 · Foggy open sea | A soft horizon sits near the upper third. Distant ripples dissolve into blue-gray haze, while darker foreground waves add texture and depth. No object dominates the frame. | Set the hero horizon around 35–40% of its height. Use subdued foreground water to meet the page background and reserve a calm, dark area for type. |
| 2 · Ice mass in darkness | A jagged central-right form rises out of near-black. Cold side light catches thin ridges, with large areas of shadow and negative space. | Use the supplied photograph as the sole About background, with the cold ridge light to the right and open black space for text. |
| 3 · Lighthouse | A centered tower rises from a dark silhouette. Its bright lantern sends broad diagonal shafts through fog, contrasting hard tower edges and soft illumination. | Give the hero one clear visual focal point. Shift the tower to the right third on desktop and preserve a stable left text zone. Later motion should pivot at the lantern and keep bright light away from the name. |
| 4 · Iceberg and reflection | A compact block of ice sits just right of center. A pale top, shadowed face and broken reflection convey volume and scale against midtone fog. | Use the isolated iceberg and reflection as the sole Projects scenery. Keep application figures crisp and readable. |
| 5 · Shipwreck | A grounded sailboat and cliff hold the right side. A curve of wet shoreline leads from the lower left to the hull. A faint lighthouse and tiny birds add depth and scale. | An earlier reference for maritime depth and framing. |

## 3. Creative direction

Give each primary route one full-bleed scene: lighthouse and ocean for Home, an illuminated ice formation in near-black for About, iceberg and fog for Projects. Use natural light, atmospheric depth, negative space and shared maritime typography. Set type directly over the landscape. Use limited localized contrast only where required.

## 4. Color palette

| Token | Hex | Use |
| --- | --- | --- |
| bg | #080F15 | Main background and hero fallback |
| surface | #101C25 | Project sections and caption fields |
| surface-raised | #162633 | Screenshot backplates and pressed states |
| abyss | #05090D | Atlas art and deep shadows |
| text | #EAF0F3 | Primary text and icons |
| muted | #A9BAC5 | Secondary copy and metadata |
| link | #B5D4E4 | Links and current navigation |
| focus | #C4E6F8 | Focus outline |
| rule | #354653 | Decorative rules |
| control-border | #738C9D | Functional control boundaries |
| sea | #233C4C | Scenic grading |
| fog | #738C99 | Scenic midtones |
| lantern | #D6E4EA | Local beacon highlights |
| skyops | #A3BBC8 | SkyOps media accent |
| atlas | #A8BEE1 | Atlas media accent |

Use the supplied color variant of the approved university mark. Test text and controls over the brightest point of each crop and motion frame where they overlap.

## 5. Typography

| Role | Typeface | Fluid size | Line height |
| --- | --- | --- | --- |
| Homepage H1 | Instrument Serif | 52–112 px | 0.98 |
| Project H1 | Instrument Serif | 48–96 px | 1.0 |
| Section H2 | Instrument Serif | 38–64 px | 1.05 |
| Preview H3 | Instrument Serif | 30–46 px | 1.1 |
| Body | Instrument Sans | 16–18 px | 1.6 |
| Navigation and actions | Instrument Sans medium | 14–16 px | 1.4 |
| Caption and stack | Instrument Sans | 13–14 px | 1.45 |

Use Georgia and system sans as fallbacks. Cap long prose at roughly 62 characters per line. Use sentence case. Let the hero name break between first and last name while preserving one semantic heading.

## 6. Layout and interaction tokens

| Token | Value |
| --- | --- |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64, 96 px |
| Section padding | 64 px mobile, 80 px tablet, 96–112 px desktop |
| Content max / reading max | 1280 px / 62ch |
| Gutter | 20 px mobile, 32 px tablet, 56 px desktop |
| Columns / gap | 4 / 16 px mobile, 8 / 24 px tablet, 12 / 32 px desktop |
| Tablet / desktop / wide breakpoints | 768 / 1024 / 1440 px |
| Media / button radius | 0 / 2 px |
| Rule / focus | 1 px rule, 2 px focus ring with 3 px offset |
| Interactive target | At least 44 × 44 px |
| Fast / reveal / route timing | 160 / 320 / 240 ms |
| Exit and enter easing | cubic-bezier(0.45, 0, 0.55, 1) and cubic-bezier(0.22, 1, 0.36, 1) |

Keep shared values as CSS custom properties mapped to Tailwind where useful. Use a transparent header with inline Home, About and Projects links across sizes. Style hover and current location with thin underlines. Use recognizable GitHub and LinkedIn marks and an envelope icon at 18–20 px inside generous hit areas. Provide accessible names and visible focus. Use descriptive labels for project links. A solid light fill marks a primary action where needed, and an outline or underline marks a secondary action. Define color changes for hover and pressed states and a separate visible focus ring.

## 7. Sitemap

| Destination | Content |
| --- | --- |
| / | Full-viewport lighthouse opening, short introduction, and links to About and Projects |
| /about | Cold-lit ice formation, biography, UMN education, experience, interests and aspirations |
| /projects | One iceberg-and-ocean environment for SkyOps and Atlas, with room for actual screenshots and verified links |

Use the same integrated Home, About and Projects navigation on all three routes with an accessible current-page state. The retired case-study URLs redirect to the Projects index.

## 8. Primary page layouts

**Home.** Fill the first viewport with the lighthouse landscape, including the transparent navigation, name, subtitle, social links and a quiet scroll cue. Place text in the darker water to the left on wide screens and below the lantern on phones. Below the fold, share one short personal introduction and links to About and Projects. Keep the same lighthouse image visible as the reader scrolls, using a stationary layer and limited shading where text needs it.

**About.** Use the supplied cold-lit ice formation as the only scenic image. Preserve its native aspect ratio and natural blacks, shadows and blue ridge light. Anchor it to the right on wider screens and place it above the opening copy on narrow screens. Extend the near-black field to fill the viewport around the image, with no gradient overlay. Keep the image stationary during scrolling. Set the biography, UMN mark and degree, professional experience, interests and aspirations in off-white editorial type directly over the scene. Use verified public-facing role details.

**Projects.** Use a single dark iceberg-and-ocean scene for the entire index. Show SkyOps first, then Atlas in a readable editorial column. Each entry includes its description and technologies, with space for verified screenshots and GitHub/live destinations. Omit unavailable media and destinations from the public page. Real application screenshots are functional content and keep their original colors. The shared sea remains visible around the work, with no decorative project-specific artwork on this page.

## 9. Project presentation

Keep SkyOps and Atlas on the Projects index. Lead with the problem and verified features, then show the technology stack, live link, and repository. Pair the SkyOps entry with a guest-console capture. Include an Atlas screenshot when one is available. Explain that Atlas is a screening heuristic and its ranking cannot confirm habitability. Open external web links in a new tab, keep internal navigation in the same tab, and use mailto for email.

## 10. Components and stack

| Components | Responsibility |
| --- | --- |
| SiteHeader, SiteFooter, SocialLinks | Shared landmarks and navigation |
| Container, Section, ActionLink, IconLink | Shared grid, spacing and controls |
| PageScene, Hero | One persistent decorative background per primary route, with shared navigation and semantic scrolling content |
| AboutSection, UniversityAffiliation | Bio, education and university mark |
| ProjectList | Typed project content, optional application figures and verified links on a shared scene |
| SceneVideo | Optional desktop footage with a static fallback and a pause control |
| ArchitectureFigure | Project-specific technical diagram with an adjacent text equivalent |
| AmbientMotion, MotionControls, Reveal | Optional client enhancements with static defaults |

Use the Next.js App Router for three statically rendered content routes, React for reusable components, TypeScript for project and media fields, and Tailwind for layout and state styles. Add Motion / Framer Motion during the enhancement phase for selected reveals and transitions. Use CSS for simple hover and ambient transforms. Deploy on Vercel. The site uses typed local content and links out to the project apps. The portfolio requires no backend, database or client data fetching.

## 11. Proposed directory structure

- `DESIGN.md`
- `src/app/` — shared layout, global styles, primary pages at /, /about and /projects, plus metadata routes.
- `src/components/site/` — header, footer, links and layout primitives.
- `src/components/home/` — lighthouse hero and home introduction.
- `src/components/projects/` — case-study sections, figures, actions.
- `src/components/motion/` — optional effects and motion controls.
- `src/content/` — biography, social destinations and typed project entries.
- `public/media/` — posters, university mark, screenshots, optional loops and share images.

## 12. Motion strategy

Preserve the approved still images. The initial release uses brief CSS entry, hover, and scroll motion under the no-preference motion media query. Content is visible before interaction and remains visible if scroll-driven animation is unsupported. The shared scene accepts optional future video with a still fallback and a pause control. Mobile, reduced-motion, and data-saving visitors keep the still.

## 13. Environmental imagery and video

Use one scenic asset per page. Home uses lighthouse.webp, About uses about-ice.webp, and Projects uses iceberg.webp. Let each image stay behind the reading content as a stationary layer, with focal crops and shading set per route. The layer is transparent to input and hidden from assistive technology. Retain color fallbacks, so a slow image or unsupported positioning leaves the content readable. Treat the UMN mark, social icons and verified application screenshots as functional assets.

Future motion can move or replace the same scenic layer with a matching clip. Consider restrained desktop parallax only after the static crops are approved. Preserve the same subject, lighting, composition and reading zone across all of a route's content. Reduced-motion mode keeps the still. Avoid loading additional scenic layers or videos during the static phase.

## 14. Accessibility and performance

- Provide semantic landmarks, skip link, heading order, visible focus, accessible icon names, and meaningful image alternatives for screenshots. Treat purely scenic imagery as decorative. Give architecture and charts text equivalents. Treat the university mark as decorative when the name is adjacent.
- Verify 4.5:1 normal-text contrast and 3:1 for large text and functional control boundaries. Test image overlays in the brightest state. Keep tap areas at least 44 × 44 px. Verify native anchor, keyboard, direct-route and Back behavior.
- Test 320, 390, 768, 1024 and 1440 px, short landscape screens, and 200% text zoom. Ensure a clear lighthouse subject and text zone at each crop.
- Prioritize the hero poster and lazy-load other photography and screenshots. Set image dimensions, defer demo players, and load only required font files. Initial budgets are 250 KB for the mobile hero, 450 KB for desktop, and 2 MB per optional loop version. Keep video off the critical path.
- Target LCP ≤2.5 s, CLS ≤0.1 and INP ≤200 ms. Check throttled mobile performance, Safari playback, reduced motion and image fallback. Publish descriptive route metadata and test link destinations. Pending links stay as editorial placeholders until verified.

## 15. Implementation roadmap

| Phase | Work and acceptance |
| --- | --- |
| 1 · Scaffolding and design system | Establish route shells, tokens, type and primitives. Verify shared defaults render. |
| 2 · Revised static foundation | Build Home, About and Projects with one scene each and shared navigation. Approve wide and phone layouts. |
| 3 · Project detail and case studies | Complete project media and verified destinations, then build dedicated case studies. Confirm project claims and use real media where available. |
| 4 · Navigation and functional interactions | Refine navigation and interactive project media. Verify keyboard, touch and direct routing. |
| 5 · Environmental animation | Add restrained fog and beam. Evaluate optional video, pause behavior and static fallback. |
| 6 · Interactive motion and transitions | Add reveals and preview interactions. Verify reduced motion and navigation behavior. |
| 7 · Responsive, accessibility and performance refinement | Check crops, contrast, keyboard and touch targets, and media performance on representative devices. |
| 8 · Final testing and Vercel deployment | Verify links, copy, metadata and all routes on the production build. |

## 16. Design and technical challenges

| Challenge | Mitigation |
| --- | --- |
| The lighthouse light washes out the name | Keep a stable type zone, separate the scrim from motion and inspect the full loop. |
| Mobile cropping loses the focal point | Create a portrait composition and verify the lantern and name together. |
| Dark footage bands or strains phones | Keep the poster as baseline, cap video size and inspect on a lower-powered phone. |
| Scenic visuals obscure the engineering | Give real application figures their own space and caption the actual workflows. |
| SkyOps plans appear as shipped features | Check the public build and architecture before publishing the case study. |
| Atlas ranking implies confirmed habitability | Explain the screening inputs and limits adjacent to the chart. |

## 17. Remaining deployment inputs

- Set PORTFOLIO_SITE_URL after selecting the production origin.
- An Atlas application screenshot is optional. Add it to the typed project media when available.
- Optional Higgsfield video can be added later without replacing or restructuring the initial scene.
