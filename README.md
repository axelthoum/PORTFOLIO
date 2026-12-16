# Axel Thoumyre · Portfolio

Personal portfolio of Axel Thoumyre, AI engineer. It presents selected case
studies (context, what I built, result, stack), experience, skills and contact
details.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).
It is a fully static site with no client-side framework; the only script is the
light/dark theme toggle.

## Run locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks, then builds to dist/
npm run preview   # serves the production build
```

## Edit the content

All text lives in data files. Nothing needs to change in the components.

| What | Where |
| --- | --- |
| Name, headline, availability, contact links, CV path, photo | `src/data/profile.yaml` |
| Case studies (one file per project) | `src/content/work/*.md` |
| Work experience | `src/data/experience.yaml` |
| Skills | `src/data/skills.yaml` |
| Certifications and competitions | `src/data/credentials.yaml` |
| Education and spoken languages | `src/data/education.yaml` |

Each file is validated against the schema in `src/content.config.ts` during
`npm run build`, so a missing or misspelled field fails with a clear error.

**Add a case study**: copy an existing file in `src/content/work/`, rename it
(the file name becomes the URL, e.g. `my-project.md` → `/work/my-project/`) and
edit the frontmatter. `order` sets its position.
Optional fields: `video` (opens from a *Watch demo* button), `gallery`
(screenshots), `scores` (before/after meters under the result) and `diagram`.
Media files go in `public/media/`; company logos for the experience section go
in `public/logos/` (`logo` field in `experience.yaml`).

**Add a photo**: put the image in `public/` (e.g. `public/photo.jpg`) and set
`photo: /photo.jpg` in `src/data/profile.yaml`. Initials are shown until then.

**Update the CV**: replace `public/CV_Axel_Thoumyre_EN.pdf` (keep the name, or
change `cv` in `profile.yaml`). The published CV has no phone number.

## Social preview image

`public/og.png` is the 1200×630 image shown when the link is shared on LinkedIn.
Regenerate it after changing the name, headline or photo:

```bash
npm i -D playwright && npx playwright install chromium   # once
npm run og
```

## Deployment

The site deploys to [Vercel](https://vercel.com):

1. Import this repository in Vercel (*Add New → Project*). The Astro preset is
   detected automatically; no settings to change.
2. Every push to `main` deploys to production; every other branch gets a
   preview URL.

**Custom domain**: add it under *Project → Settings → Domains* in Vercel, then
update `site` in `astro.config.mjs` so canonical URLs, the sitemap and
`robots.txt` use it.

## Project structure

```
src/
  content/work/      case studies (Markdown)
  data/              profile, experience, skills, credentials, education (YAML)
  content.config.ts  content schemas
  components/        UI components
  layouts/           page shell (sidebar, top bar, SEO tags)
  pages/             routes: /, /work/[slug]/, 404, robots.txt
  styles/global.css  theme tokens (dark and light)
public/              CV, favicon, Open Graph image
scripts/             Open Graph image generator
```
