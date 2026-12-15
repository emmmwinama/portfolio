# Emmanuel Mwinama — Portfolio

A portfolio site for employers, built with Next.js 16 (App Router), TypeScript and Tailwind CSS v4.

## Edit your content

All content lives in **`src/data/profile.ts`**. Search it for `TODO` and fill in real details:

- **Experience**: your roles, written as outcomes with numbers ("cut X from 2 days to 10 minutes").
- **Projects**: problem, what you built, outcome, plus repo and live-demo links. Each project gets its own case-study page at `/projects/<slug>`.
- **LinkedIn**: add it to `socials`, since recruiters look for it.
- **Site URL**: set `site.url` to your final domain (used for SEO, the sitemap and social previews).
- **Résumé**: export a copy of your CV **without the references page, phone or address**, save it as `public/resume.pdf` and set `resumeUrl: "/resume.pdf"`. The résumé buttons stay hidden until you do.

## What's included

- Hero with availability badge, résumé download and clear calls to action
- About, Experience timeline, Projects (cards + case-study pages), Skills, Contact
- Light/dark theme (follows the system, remembers the visitor's choice, no flash)
- SEO: per-page metadata, Open Graph/Twitter cards, a generated social image, `sitemap.xml`, `robots.txt`, JSON-LD `Person` structured data
- Accessibility: semantic landmarks, skip link, visible focus styles, alt text, reduced-motion support
- Static prerendering for fast loads; print styles hide navigation

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new) (zero config), then attach a custom domain. A custom domain reads as more professional than a default subdomain.
