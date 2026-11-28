# krish — personal site

A personal website built with [Astro](https://astro.build): an editorial design with a warm paper palette, serif headlines, light and dark themes, page transitions, and Markdown for projects and writing.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview
```

## Make it yours

| What | Where |
| --- | --- |
| Name, headline, bio, experience, socials, email, timezone | `src/site.config.ts` |
| Blog posts (Markdown/MDX) | `src/content/blog/` |
| Projects / case studies | `src/content/projects/` (`colors` sets the cover gradient, `featured` puts it on the home page) |
| Colours, fonts, type scale | `src/styles/global.css` (`:root` tokens) |
| Domain (sitemap, RSS, canonical URLs) | `site` in `astro.config.mjs` |

## Features

- Light and dark themes, following the system setting, with a toggle
- View transitions between pages, including shared-element project covers
- Scroll reveals, an animated hero, a stack marquee and a live local clock (all respect `prefers-reduced-motion`)
- Floating bottom nav on mobile
- RSS (`/rss.xml`), sitemap, Open Graph tags and a 404 page
- Blog posts with a reading-time estimate and a reading progress bar
