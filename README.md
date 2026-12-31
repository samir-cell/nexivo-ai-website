# Nexivo AI website

Static marketing site for Nexivo AI, a Pune-based AI automation agency.

Built with React 19, Vite 8, TypeScript 7, Tailwind CSS 4, React Router 7 and Lucide icons.
The build prerenders each route to static HTML. There is no backend, database, PHP or WordPress.

## Requirements

- Node.js 22.19 or later
- Bun 1.2 or later (optional; npm also works)
- Google Chrome (only for the end-to-end, accessibility and Lighthouse scripts)
- Git (optional)

## Install and run locally

```bash
bun install
bun run dev
```

Open the local URL that Vite prints (usually `http://localhost:5173`).

With npm:

```bash
npm install
npm run dev
```

## Before you launch: add the official contact details

Open `src/config/site.ts`. Replace these three placeholders:

- `[ADD OFFICIAL EMAIL]`
- `[ADD OFFICIAL PHONE]`
- `[ADD OFFICIAL LINKEDIN URL]`

This is the only place where contact details live. Every link on the Contact page reads from this file.
While a value is still a bracketed placeholder, the site shows a "Being added" panel in place of a link.
Never launch with a placeholder left in.

Also check `src/config/site.ts` for the company name, domain, navigation labels and footer groups.

## Change the content

All page copy is in `src/content/`. Each file holds plain data that the pages render:

| File | What it controls |
| --- | --- |
| `home.ts` | Homepage headline, sections, outcomes and workflow text |
| `services.ts` | Services list, featured services and service detail content |
| `sectors.ts` | Sectors list and sector detail content |
| `howWeWork.ts` | Process steps and client expectations |
| `about.ts` | About page story and principles |
| `contact.ts` | Contact page headings and guidance |
| `faqs.ts` | FAQ questions and answers |

To add a service or sector, add an entry to the matching array. Each page reads the array, so no page code changes are needed.

Route titles, descriptions and sitemap flags are in `src/config/routes.ts`.

Content rules to follow:

- Write about customer results, not technology features.
- Do not invent facts, statistics, clients or testimonials.
- Do not promise guaranteed outcomes.
- Do not make regulated claims.

## Design system

Colors and component styles are in `src/styles.css`.

- Page background: `#FAFAF8`
- Soft grey panel: `#F1F2F0`
- Charcoal text: `#171717`
- Muted text: `#666666`
- Accent: `#F5A6B8`
- Accent hover: `#EC8FA7`
- Border: `#E6E6E3`

Fonts are self-hosted Latin subsets. The logo, favicon and Open Graph image are in `public/`.
To regenerate the Open Graph image and Apple touch icon with local Chrome:

```bash
bun run images
```

## Test and check

Run these before every launch.

```bash
# Type check
bun run typecheck

# Production build and prerender
bun run build

# HTML validation
bun run validate:html

# End-to-end tests (desktop and mobile)
bun run test:e2e

# Accessibility scans (axe-core, WCAG 2.2 A/AA)
bun run test:a11y

# All Playwright tests
bun run test

# Real Lighthouse audits
bun run lighthouse
```

Notes:

- Playwright and Lighthouse use your installed Google Chrome. If you use Playwright's own Chromium, set `PLAYWRIGHT_CHANNEL=chromium`.
- `bun run serve` starts a local static server on `http://127.0.0.1:4173`. The tests start it automatically.
- `bun run lighthouse` writes HTML and JSON reports to `reports/lighthouse/` and fails if any score is below 95.

### Last recorded results

Playwright: 49 passed, 5 skipped, 0 failed.
axe-core: 14 scans, 0 violations.
HTML validation: 0 errors.

Lighthouse, run on the local static server:

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| Home, mobile | 98 | 100 | 100 | 100 |
| Home, desktop | 100 | 100 | 100 | 100 |
| Services, mobile | 99 | 100 | 100 | 100 |
| Contact, mobile | 97 | 100 | 100 | 100 |

Reports are in `reports/lighthouse/`. Open the `.report.html` files to see the full results.

## Build output

```bash
bun run build
```

This runs three steps:

1. `vite build` builds the client bundle.
2. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` builds the server entry used for prerendering.
3. `node scripts/prerender.mjs` writes one HTML file per route, plus `sitemap.xml` and `robots.txt`.

The result is in `dist/`. Routes:

- `/`
- `/services/`
- `/sectors/`
- `/how-we-work/`
- `/about/`
- `/contact/`
- `/404` (noindex, served with HTTP 404)

Unknown paths return `404.html` with a 404 status. There is no single-page-app rewrite rule, so the 404 status stays correct.

To preview the built site locally:

```bash
bun run serve
```

## Deployment

The site is fully static. Upload the contents of `dist/` to any static host.

The build command is `bun run build` (or `npm run build`). The publish directory is `dist`.

### Netlify

`netlify.toml` is included with the build command, publish directory and headers.
Connect the repository, or drag `dist/` into the Netlify dashboard.

### Vercel

`vercel.json` is included with the build command, output directory and headers.
Import the repository and deploy.

### Cloudflare Pages

Use these settings:

- Build command: `npm run build`
- Output directory: `dist`
- Framework preset: None

### Other static hosts

Upload `dist/` to any web server or object storage with a static site front end.
Keep the folder structure. Do not add a fallback to `index.html`, or the 404 status will break.
Make sure `404.html` is served for unknown paths.
Copy the headers from `public/_headers` to your host if it supports custom headers.

## After deploy checklist

- [ ] All three contact placeholders are replaced with real details.
- [ ] Email, phone and LinkedIn links open correctly.
- [ ] `https://nexivoai.com/robots.txt` and `https://nexivoai.com/sitemap.xml` load.
- [ ] An unknown URL shows the 404 page and returns HTTP 404.
- [ ] The site works on a phone.
- [ ] Lighthouse scores are 95 or higher on the live URL.

## Known limits

- The site has no contact form, because there is no backend to receive it. The Contact page uses direct links only.
- There is no WhatsApp link.
- There is no analytics, tracking or cookie banner.
- Showcase content must stay honest. Do not add statistics, logos or testimonials unless they are real and approved.

## Project structure

```text
src/
  config/       site settings, contact details, routes
  content/      editable page copy
  components/   layout, UI and workflow visuals
  lib/          SEO and structured data helpers
  App.tsx       routes
  main.tsx      browser entry
  entry-server.tsx  prerender entry
  styles.css    theme, fonts and component styles
public/         icons, manifest, headers, images
scripts/        prerender, static server, image generator, Lighthouse
tests/          Playwright end-to-end and accessibility tests
reports/        Lighthouse reports
```
