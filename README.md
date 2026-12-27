# Chathuranga L Jayawardhana — portfolio

A six-page portfolio built with Next.js 16 (App Router) and React 19. The look
borrows from weekly manga magazines — ink-bordered panels, halftone dots, speed
lines and a different tint of newsprint for each section — while every word on
the page is plain English.

## Run it

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # production build
pnpm lint
```

## Pages

| Tab | Route | What's on it |
| --- | --- | --- |
| Home | `/` | Introduction, a card for each page, and the newest free tool |
| Work | `/work` | Projects and the tools I use |
| Products | `/products` | Apps I run as a business, starting with PartsPro |
| Free tools | `/free-tools` | Free websites and apps for charities and community groups |
| About | `/about` | Experience, certificates and how I work |
| Contact | `/contact` | Email, WhatsApp, GitHub and LinkedIn |

To add a free tool, add an entry to `FREE_TOOLS` in `lib/data.ts` and, if it
has a live demo, a 1920×1200 screenshot in `public/free-tools/`.

## Where things live

- `lib/data.ts` — all the content: the page tabs, links, quick facts, skills
  (each with a plain-language explanation), projects, free tools, experience,
  certificates and "How I work". Edit this file to change what the site says.
- `app/globals.css` — colour tokens, responsive layout classes, hover effects
  and animations.
- `app/layout.tsx` — fonts and page metadata. Both fonts are self-hosted from
  `app/fonts` (SIL Open Font License), so the build never calls Google Fonts.
- `app/*/page.tsx` — one folder per page; each puts sections together.
- `components/` — one file per section (`Hero`, `HomeGuide`, `ToolSpotlight`,
  `Projects`, `Skills`, `FreeTools`, `Experience`, `Certificates`, `HowIWork`,
  `Contact`), plus `SiteShell` (header, footer and floating buttons shared by
  every page), `PageHeader` and other shared pieces in `ui.tsx`, and two hooks:
  - `useReveal` — panels ink in the first time they scroll into view.
  - `useScrollEffects` — the header's progress line, the hero parallax, and the
    timeline that fills in as you scroll.
- `public/` — `hero-manga.png` (the drawing), `chathuranga-photo.jpg` (the
  real photo the hero lens reveals) and `free-tools/` (screenshots).
