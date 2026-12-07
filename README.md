# Abdirahman Ahmed · Portfolio

A maritime portfolio built with the Next.js App Router, React, TypeScript, and Tailwind CSS. The three pages are Home, About, and Projects. Content is local and the site requires no database or backend.

## Run locally

Use Node.js 22 LTS or a newer supported release and npm.

```powershell
npm ci
npm run dev
```

Visit the Local address Next.js prints. Keep the development server running while previewing.

## Verify and build

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

If Windows reports EPERM while rewriting the Next.js cache, stop the running server. Prefer a clean checkout outside OneDrive for production verification. Use the committed lockfile for installations.

## Edit content

- **Name, subtitle, intro, biography, interests, education, social links** — edit `src/content/site.ts`. Update the expected graduation date in `education.graduation`. Use HTTPS for web destinations and `mailto:` for email.
- **Experience** — edit `src/content/experience.ts`. Add or update an entry with its role, organization, dates, and a short description.
- **Projects** — edit `src/content/projects.ts`. Add a unique key and supply the name, description, motivation, verified features, technologies, live URL, and repository URL. To include an application screenshot, place it in `public/media/` and add a `media` entry with its public path, alt text, caption, and actual pixel dimensions. Leave the field out when a screenshot is unavailable.
- **Page descriptions** — edit `src/content/metadata.ts`. The shared social image is `public/media/portfolio-social.jpg`.

## Add a Higgsfield background

1. Export a short, seamless H.264 MP4 with no sound. Match the composition and first frame to the route’s existing WebP.
2. Save it to `public/media/`, then set `video: "/media/your-loop.mp4"` on the matching route in `src/content/scenes.ts`. Keep the image entry as the poster. Adjust the route’s `focalPoint` if needed.
3. Preview a wide screen, small screen, reduced-motion mode, and the pause control. The poster remains when video is unavailable, playback is paused, or the device prefers reduced motion or data saving. Keep footage brief and compressed.

## Deploy to Vercel

1. Push your reviewed commits, then import the repository into Vercel as a Next.js project. Use the repository root and default build/install settings.
2. Once the intended production origin is known, set `PORTFOLIO_SITE_URL` for the Production environment to that HTTPS origin. Leave the variable unset in previews unless those previews are intentionally indexable.
3. Deploy or redeploy after setting the variable. Verify `/`, `/about`, `/projects`, `/robots.txt`, and `/sitemap.xml`. Check the public homepage share preview with LinkedIn Post Inspector.
4. The configured origin supplies canonical URLs, sitemap entries, and absolute social-image URLs. With no origin configured, the sitemap has no entries and robots blocks indexing.

The portfolio does not require secrets, a resume file, or a production domain to build.
