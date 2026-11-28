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

## UI SDK

Interactive parts use [UI SDK](https://ui-sdk.dev) web components (`@ui-sdk/web`), which are unstyled and accessible and are styled here with the site's own tokens:

- **⌘K / Ctrl+K command menu** (`src/components/CommandMenu.astro`): Dialog + Command. Jump to any page, project or post, toggle the theme, or copy your email.
- **Tooltips** on the header buttons and the copy-email button.
- **Toasts** (`ui-toast-region` in `src/layouts/Base.astro`). Add `data-copy-email="you@site.com"` to any button to copy the address and show a toast.
- **Segmented control** to filter posts by tag on `/blog`.

The package docs ship in `node_modules/@ui-sdk/web/docs/`.
