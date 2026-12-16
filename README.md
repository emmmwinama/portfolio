# Emmanuel Mwinama — Portfolio

A portfolio site for employers, built with Next.js 16 (App Router), TypeScript and Tailwind CSS v4.

## Edit your content

All content lives in **`src/data/profile.ts`**. Search it for `TODO` and fill in real details:

- **Experience**: your roles, written as outcomes with numbers ("cut X from 2 days to 10 minutes").
- **Projects**: problem, what you built, outcome, plus repo and live-demo links. Each project gets its own case-study page at `/projects/<slug>`.
- **LinkedIn**: add it to `socials`, since recruiters look for it.
- **Site URL**: comes from Railway automatically; set a `SITE_URL` variable if you use a custom domain.
- **Résumé**: export a copy of your CV **without the references page, phone or address**, save it as `public/resume.pdf` and set `resumeUrl: "/resume.pdf"`. The résumé buttons stay hidden until you do.

## Design notes

The site is meant to read like a well-set CV, not a template: IBM Plex type, a paper-and-ink palette that follows the system light/dark setting, one accent colour for links, and no animation. Copy is written in the first person with specific names and numbers.

Also included: a case-study page per project, per-page metadata, an Open Graph image, `sitemap.xml`, `robots.txt` and JSON-LD `Person` data. It also has a skip link and visible focus styles, and it prints cleanly.

## Run locally

```bash
npm install
npm run dev
```

## Deploy (Railway)

1. In Railway, create a project from the GitHub repo `emmmwinama/portfolio`. Railway detects Next.js and runs `npm run build`, then `npm start`. No config file is needed: `next start` listens on Railway's `PORT`.
2. In the service's **Settings → Networking**, click **Generate Domain** (or add your custom domain).
3. Redeploy once after the domain exists, so the sitemap and link previews pick it up from `RAILWAY_PUBLIC_DOMAIN`.
4. With a custom domain, set a `SITE_URL` variable (e.g. `https://emmanuelmwinama.com`) in the service's **Variables**. It takes priority.

Every push to `main` deploys automatically.
