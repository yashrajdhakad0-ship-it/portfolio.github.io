# Yashraj Dhakad — Portfolio

A Next.js (App Router) portfolio site. Playful/bold aesthetic, soft pastel
palette (lavender, mint, blush), corkboard/sticker motif, scroll-triggered
motion via Framer Motion, and a custom cursor. No dark/neon theme, no 3D
libraries — animation does the work instead.

## Run it locally

You'll need [Node.js](https://nodejs.org) 18.17+ installed.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  layout.tsx      — fonts (Fraunces, Space Grotesk, JetBrains Mono) + metadata
  page.tsx         — assembles all sections
  globals.css      — design tokens, grain texture, cursor, base styles
components/
  Nav.tsx          — sticky pill nav
  Hero.tsx         — name, blobs, floating stickers
  Marquee.tsx       — scrolling tape divider
  About.tsx        — education + marks
  Experience.tsx    — Tech Club activities
  Projects.tsx      — featured projects
  Skills.tsx        — skill badges by category
  Certifications.tsx
  Contact.tsx
  Blob.tsx          — reusable morphing blob shape
  StickerCard.tsx    — reusable tilted "pinned card"
  Cursor.tsx         — custom cursor (desktop only)
```

## Things to personalize before deploying

- **Project links** — `components/Projects.tsx` has `href: "#"` for both
  projects. Swap in your real GitHub repo / live demo URLs.
- **GitHub & LinkedIn** — `components/Contact.tsx` has placeholder `href="#"`
  links; add your real profile URLs.
- **Favicon** — add your own `app/icon.png` (or `.ico`) if you want a custom tab icon.
- **Resume PDF** — if you want a "Download résumé" button, drop your PDF in
  `public/` (e.g. `public/resume.pdf`) and link to it, e.g.
  `<a href="/resume.pdf" download>Download résumé</a>`.

## Design notes

- Colors, fonts, and animation keyframes live in `tailwind.config.ts` — that's
  the single place to retune the palette or motion timing.
- The custom cursor and most motion respect `prefers-reduced-motion`.
- Mobile: floating hero stickers hide below `sm:` to keep small screens
  uncluttered; everything else is responsive by default with Tailwind's grid
  utilities.

## Deploying

The easiest path is [Vercel](https://vercel.com) (made by the Next.js team):
push this to a GitHub repo, import it on Vercel, and it deploys automatically
on every push. No config needed.
