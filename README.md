# concurrent-minds.dev

The website of **Concurrent Systems AI** (brand: *Concurrent Minds*) — the real-time
and applied-AI engineering practice of Daniel Casadevall Pino, Barcelona.

A technical front door: what the practice builds, the seven components it is built
from, and clickable public proof for each.

## Stack

- Next.js 16 (App Router, Turbopack) + TypeScript
- Tailwind CSS 4, theme tokens in `app/globals.css` (light + dark)
- Static generation; bilingual EN/ES under `/[lang]`
- Vercel Web Analytics

## Layout

| Path | What it holds |
|---|---|
| `content/components.ts` | the seven components, bilingual — problem, design, evidence |
| `content/site.ts` | identity, public evidence links, track record |
| `lib/i18n.ts` | languages and all site-wide copy |
| `components/Diagram.tsx` | the seven diagrams, inline SVG, theme-aware |
| `app/[lang]/page.tsx` | the single-page site |
| `app/[lang]/components/[slug]/page.tsx` | one detail page per component |

Content is derived from the technical annex of the ENISA *informe de actividad
emprendedora* file (December 2026).

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Licence

Copyright © Daniel Casadevall Pino. All rights reserved.
