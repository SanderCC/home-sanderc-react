# sanderc.net

Personal site for Sander Constantin — CV, experience, education, skills and a
small portfolio, available in English, Dutch and French.

Built with [Next.js](https://nextjs.org) (App Router, static export). Next.js only runs at build
time: the exported pages are plain HTML and CSS with one small script, so old phones and laptops
can run the site easily.

## Available scripts

- `npm run dev` (alias `npm start`): start the Next.js dev server.
- `npm run build`: type-check and export the site to `out/`, then run `scripts/finish-html.mjs`,
  which removes the React/Next.js scripts, inlines the CSS and sets the right `<html lang>`.
- `npm run preview`: serve the exported `out/` folder locally.
- `BASE_URL=http://localhost:3000 npx playwright test -c playwright.demo.config.ts`: test a served
  `out/` folder (layout, SEO, menu, language, image loading).

## Project structure

- `src/app/`: one folder per route. English lives at the root, `[lang]` holds Dutch and French.
- `src/views/`: the content of each page. `src/components/`: the building blocks.
- `src/data/`: homepage copy, CV content and projects, per language. `src/i18n/`: routes and shared texts.
- `src/lib/seo.ts`: titles, descriptions, canonical/hreflang URLs and schema.org data.
- `src/css/site.css`: all styles, mobile first. `src/fonts/`: the two fonts, reduced to what the site uses.
- `public/site.js`: the only browser script (explanation switch, menu, language choice, preloading
  images after the page has loaded, and analytics on the live domain).
- `content/`: all CV content as Markdown, plus the homepage copy. This is an archive: the site reads
  `src/data/` and `src/i18n/`, so update both.

Everything is a server component. `"use client"` does nothing in the exported site, so the build
fails when it finds one: put browser behaviour in `public/site.js`.

## Languages and URLs

Every language has its own URLs: English at `/about/`, Dutch at `/nl/about/`, French at
`/fr/about/`. Visitors on an English URL are sent to their stored or browser language.

<!-- Security scan triggered at 2025-09-02 02:05:39 -->

<!-- Security scan triggered at 2025-09-09 05:33:33 -->

<!-- Security scan triggered at 2025-09-28 15:36:36 -->


<!-- Security scan triggered at 2026-08-31 16:53:41 -->

<!-- Security scan triggered at 2026-08-31 16:42:12 -->

<!-- Security scan triggered at 2026-08-31 18:08:29 -->

<!-- Security scan triggered at 2026-09-02 06:43:26 -->

<!-- Security scan triggered at 2026-09-02 06:47:39 -->

<!-- Security scan triggered at 2026-09-08 02:00:00 -->