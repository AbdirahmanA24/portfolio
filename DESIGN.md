# Abdirahman Ahmed — Portfolio Design

Proposed for approval · December 6, 2026

## 1. Vision

Build a cinematic maritime portfolio for Abdirahman Ahmed, a B.S. Computer Science student at the University of Minnesota – Twin Cities pursuing AI, software, and data engineering. A visitor should immediately know whose site this is, what he builds, and how to reach him. Recruiters can scan two flagship projects quickly. Engineers can follow each project from motivation to architecture and see evidence from the actual application.

## 2. Reference analysis

Images are numbered in the order supplied. They establish the art direction. Production assets and usage rights are pending.

| Reference | Composition and lighting | Design implication |
| --- | --- | --- |
| 1 · Foggy open sea | A soft horizon sits near the upper third. Distant ripples dissolve into blue-gray haze, while darker foreground waves add texture and depth. No object dominates the frame. | Set the hero horizon around 35–40% of its height. Use subdued foreground water to meet the page background and reserve a calm, dark area for type. |
| 2 · Ice mass in darkness | A jagged central-right form rises out of near-black. Cold side light catches thin ridges, with large areas of shadow and negative space. | Use an isolated edge-lit planetary form for Atlas, with darkness around it and fine texture confined to the subject. |
| 3 · Lighthouse | A centered tower rises from a dark silhouette. Its bright lantern sends broad diagonal shafts through fog, contrasting hard tower edges and soft illumination. | Give the hero one clear visual focal point. Shift the tower to the right third on desktop and preserve a stable left text zone. Later motion should pivot at the lantern and keep bright light away from the name. |
| 4 · Iceberg and reflection | A compact block of ice sits just right of center. A pale top, shadowed face and broken reflection convey volume and scale against midtone fog. | Carry that quiet framing into Atlas. Give figures room around their subject. Keep the real project chart crisp and use a faint horizontal rule beneath technical media. |
| 5 · Shipwreck | A grounded sailboat and cliff hold the right side. A curve of wet shoreline leads from the lower left to the hull. A faint lighthouse and tiny birds add depth and scale. | Use the wreck as the About photograph. Preserve the mast, hull and leading shoreline in the mobile crop. Use the right-heavy image beside left-aligned prose on desktop. |

## 3. Creative direction

Use one original lighthouse-and-ocean scene as the full-bleed hero. The camera sits near water level, the horizon feels distant, and diffused light picks out a single lantern. The shipwreck marks a quieter editorial section. SkyOps uses the fog references for an overcast runway or airport approach. Atlas uses the two ice references for isolated planetary imagery and directional light. Actual application screenshots retain their own colors. The same type, spacing, and rules connect all three routes.

Build the page around full-width imagery, clear negative space, square media edges, and a small number of horizontal rules. Place a localized scrim where type needs protection. Keep static fine grain on scenic imagery, clear of controls and screenshots. Give the site its identity through the framing and light of each scene.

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

Keep shared values as CSS custom properties mapped to Tailwind where useful. Use a compact AA home link and inline About and Projects links across sizes. Style hover and current location with thin underlines. Use recognizable GitHub and LinkedIn marks and an envelope icon at 18–20 px inside generous hit areas. Provide accessible names and visible focus. Use descriptive labels for project links. A solid light fill marks a primary action where needed, and an outline or underline marks a secondary action. Define color changes for hover and pressed states and a separate visible focus ring.

## 7. Sitemap

| Destination | Content and onward navigation |
| --- | --- |
| / | Hero, About, project previews, compact contact footer |
| /#about | Bio and university affiliation |
| /#projects | SkyOps and Atlas previews |
| /projects/skyops | SkyOps case study, verified external links, back to Projects, link to Atlas |
| /projects/atlas | Atlas case study, verified external links, back to Projects, link to SkyOps |

Hero social icons go directly to confirmed GitHub, LinkedIn and email destinations. Project route navigation links back to the homepage anchors.

## 8. Homepage layouts

**Hero.** On desktop, give the scene roughly 85–95% of stable viewport height. Place the tower around 70–75% of frame width. Set the name in the lower-middle left, with the subtitle “Applied AI, full-stack software, and data engineering” and the three icon links directly below it. On tablet, keep the split where both zones fit. Use a dedicated portrait crop on mobile, with the lantern above and slightly right of center and the heading on dark water below it. Allow the hero to grow in short landscape viewports and at text zoom. The static poster and heading appear from the first render.

**About.** Put the text in five columns and the shipwreck in six on desktop, with a gap between them. At medium widths, use two equal panes if copy and photo remain legible. On mobile, stack the bio and university row above the image. Crop near 4:3 while retaining the mast and shoreline. Use a small approved University of Minnesota Block M or sticker beside the university name and degree.

Proposed bio: “I’m a computer science student at the University of Minnesota – Twin Cities. I’m interested in how messy real-world data becomes software people can use, and I want to build intelligent systems that make that information easier to work with.”

**Projects.** Show SkyOps first, then Atlas. Give each preview one semantic link containing a title, summary, artwork and visible “View project” action. Use a seven-column image and five-column description on desktop. Stack artwork above copy on phones and use side-by-side composition on tablets only when the title and summary fit. A small arrow shift and subtle media zoom can respond to hover and focus. Touch opens the link in one tap.

| Preview | Summary | Artwork |
| --- | --- | --- |
| SkyOps | Full-stack aviation operations platform focused on flight disruptions, aviation weather and operational intelligence. | Original overcast runway or airport approach at dusk. Use a UI inset only when an actual capture is available and legible. |
| Atlas | Screens and ranks exoplanet candidates using NASA data and physical and environmental characteristics. | Edge-lit planet in a near-black field. Reserve the actual radius-versus-insolation figure for the case study. |

## 9. Dedicated project pages

Both pages use the same reading order. Start with a back link to Projects, H1, short summary, and verified GitHub and live app links. Follow with a hero still or confirmed application screenshot, Motivation, Problem, Features, Architecture, Technologies, Screenshots and demo, and a link to the other case study. Desktop uses a reading column and a side area for stack and links, with wider space for detailed figures. On mobile, put actions below the intro and stack everything else in reading order. Use vertical diagrams when needed. Provide a normal link to a larger screenshot where text is too small.

### SkyOps — Aviation Operations Platform

- Route is `/projects/skyops`.
- Motivation and problem: Bring flight disruption and aviation weather context into an operational view. [Confirm personal motivation and primary user workflow.]
- Features: [Verify shipped disruption views, weather views and workflows against the current build.]
- Architecture: Next.js/React interface, FastAPI/Python service, Supabase/PostgreSQL. [Verify deployed request paths, upstream data sources and persistence boundaries before drawing arrows.]
- Stack: Python, FastAPI, Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Supabase.
- Proof and links: [Overview screenshot], [verified workflow screenshot], [short walkthrough], [GitHub URL], [live application URL].

### Atlas — Exoplanet Habitability Analysis

- Route is `/projects/atlas`.
- Motivation and problem: Explore how far public observations can take an Earth-like planet search. Explain radius and insolation as screening inputs and the ranking as a heuristic with limited evidence for habitability.
- Features: Data cleanup, screening by radius and insolation, ranking, scatterplot and candidate table. [Confirm published controls, thresholds and score formula.]
- Architecture: NASA Exoplanet Archive CSV → Python/Pandas cleanup → NumPy-supported filtering and ranking → Matplotlib charts and Streamlit UI. [Verify each library’s role in the deployed version.]
- Stack: Python, Pandas, NumPy, Matplotlib, Streamlit.
- Proof and links: [Labeled scatterplot], [candidate table or filter screenshot], [walkthrough], [GitHub URL], [live application URL], [NASA dataset URL used by the build].

## 10. Components and stack

| Components | Responsibility |
| --- | --- |
| SiteHeader, SiteFooter, SocialLinks | Shared landmarks and navigation |
| Container, Section, ActionLink, IconLink | Shared grid, spacing and controls |
| Hero, EnvironmentScene | Semantic text and actions over an independent responsive poster, scrim, focal point and optional motion layer |
| AboutSection, UniversityAffiliation | Bio, shipwreck and university mark |
| ProjectList, ProjectPreview | Typed project content and one link per preview |
| ProjectCaseStudy, ProjectActions, ProjectFigure | Shared case-study layout, verified destinations and captioned media |
| ArchitectureFigure | Project-specific technical diagram with an adjacent text equivalent |
| AmbientMotion, MotionControls, Reveal | Optional client enhancements with static defaults |

Use the Next.js App Router for three statically rendered content routes, React for reusable components, TypeScript for project and media fields, and Tailwind for layout and state styles. Add Motion / Framer Motion during the enhancement phase for selected reveals and transitions. Use CSS for simple hover and ambient transforms. Deploy on Vercel. The site uses typed local content and links out to the project apps. The portfolio requires no backend, database or client data fetching.

## 11. Proposed directory structure

- `DESIGN.md`
- `src/app/` — shared layout, homepage, global styles and explicit pages under `projects/skyops/` and `projects/atlas/`.
- `src/components/site/` — header, footer, links and layout primitives.
- `src/components/home/` — hero, About, project previews.
- `src/components/projects/` — case-study sections, figures, actions.
- `src/components/motion/` — optional effects and motion controls.
- `src/content/` — biography, social destinations and typed project entries.
- `public/media/` — posters, university mark, screenshots, optional loops and share images.

## 12. Motion strategy

Approve a complete static experience first. Keep text visible before any enhancement.

| Effect | Method and limits |
| --- | --- |
| Drifting fog and lighting | Programmatic CSS transform/opacity on one or two transparent layers. Use 24–40 second loops and a stationary text scrim. |
| Lighthouse beam | Programmatic rotation of a soft asset around the lantern. Use an 18–28 second sweep at subdued brightness, clear of the text zone. |
| Water movement and reflections | Optional generated footage for natural wave and reflection behavior. Preserve the static poster as default. |
| Film grain and depth | Bake low-opacity grain into still artwork. Use subtle layer separation and optional desktop scroll parallax capped near 12 px. |
| Social icons and previews | 160 ms color, arrow and media feedback. Limit media scale to about 1.02 and support focus and touch. |
| Scroll and typography reveals | Motion opacity and travel of up to 12 px over roughly 320 ms for selected lower sections. Keep the hero heading visible immediately. |
| Route transition | Optional 240 ms incoming fade that preserves native Back, focus and scroll. |

Add a keyboard-accessible pause control for continuous motion and persist the choice across routes. Respect reduced motion by default and suppress autoplay, parallax and smooth scrolling under that preference. Pause ambient effects offscreen and while the tab is hidden.

## 13. Environmental imagery and video

Produce one original ocean/lighthouse master with landscape and phone compositions, plus the shipwreck still and aviation and planetary imagery. Record provenance and allowed usage for publishable assets. Export responsive AVIF/WebP stills and verify image quality in dark areas. Keep a stable poster behind every optional effect.

A later Higgsfield brief can specify a locked camera at water level, fixed horizon and lantern, restrained fog and wave motion, consistent exposure, no text or cuts, and a seamless 8–12 second loop. Deliver a matching still and muted inline MP4, with WebM if useful. Defer video until after the poster and content render, and use the still when playback fails, screen crops are unsuitable, or connection and motion preferences call for it. Use either baked or programmatic fog and beam in a shot where both would overlap.

Gather real project captures with descriptive captions and legible chart axes. Use a poster for each walkthrough and play it on request. Include captions or a text walkthrough when needed.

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
| 2 · Static homepage and About | Compose hero, responsive images, identity and university affiliation. Approve both wide and phone layouts. |
| 3 · Projects and case studies | Build previews and separate pages. Confirm project claims and use real media where available. |
| 4 · Navigation and functional interactions | Wire anchors, project links and social actions. Verify keyboard, touch and direct routing. |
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

## 17. Missing information and required assets

- Confirm the public GitHub profile, LinkedIn address and contact email.
- Confirm GitHub repository and live app URLs for both projects.
- Approve the proposed subtitle and About copy. Supply any first-person project motivation that should appear.
- Verify SkyOps features, data sources and deployed architecture. Verify Atlas thresholds, ranking formula, dataset version and deployed UI.
- Provide portfolio-ready hero, shipwreck, SkyOps and Atlas artwork or approve original production artwork later. Provide the approved university logo or sticker.
- Provide current screenshots and demos or walkthrough steps. Approve route share imagery before launch. Optional Higgsfield footage can wait for Phase 5.

Development begins after approval of this design.

