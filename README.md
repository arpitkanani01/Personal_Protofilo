# Arpit Kanani — Portfolio

A multi-page, statically exported portfolio for **Arpit Kanani**, Full Stack & AI/ML Engineer. Dark "warm ink" design system, serif-first typography, a colour-lens custom cursor, reactive marquee and background field, and animated page transitions — no backend, no database.

## Stack & why

| Choice | Why |
| --- | --- |
| **Next.js 15 (App Router) + TypeScript** | Real file-system routes for the five pages plus per-project detail routes, static export for hosting anywhere, first-class metadata/SEO APIs. |
| **Tailwind CSS v4** | CSS-first design tokens (`@theme` in `globals.css`) — the whole palette/type scale lives in one place. |
| **Motion (Framer Motion)** | Scroll-linked animation, shared-layout indicators (nav pill, filter pill), line-mask reveals, page-transition curtain. |
| **Lenis** | Inertial smooth scrolling that degrades to native scrolling under `prefers-reduced-motion`. |
| **Custom canvas field** | Instead of Three.js/WebGL: a hand-rolled 2D canvas dot lattice (~1 KB of code, no extra dependency) that reacts to the pointer, with a static CSS fallback. Same visual idea at a fraction of the bundle cost. |
| **lucide-react** | Thin, consistent line icons (no emoji anywhere). |

The site builds with `output: "export"` — everything ships as static files.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3001 if 3000 is taken
npm run build      # static export into ./out (also runs type checking)
npm run xampp      # export + copy into your local XAMPP htdocs (see scripts/deploy-xampp.mjs)
```

### Deploying to Vercel

1. Push the repository to GitHub.
2. In Vercel: **New Project → import the repo**. Framework preset: Next.js. No build overrides needed.
3. Set the environment variable `NEXT_PUBLIC_SITE_URL` to your final domain (e.g. `https://arpitkanani.vercel.app`) — it drives canonical OG URLs, `sitemap.xml` and `robots.txt`.
4. Deploy. The `out/` directory also works on any static host (GitHub Pages, Netlify, XAMPP) — set `NEXT_PUBLIC_BASE_PATH` if you host under a sub-path.

## Where things live

```
src/
├─ app/                    # routes (/, /about, /projects, /projects/[slug], /services, /contact)
│  ├─ layout.tsx           # fonts, metadata, JSON-LD, global chrome
│  ├─ template.tsx         # page-transition curtain + content rise (remounts per route)
│  ├─ globals.css          # design tokens, base styles, cursor rules, utilities
│  ├─ sitemap.ts robots.ts opengraph-image.tsx
├─ components/
│  ├─ cursor/CustomCursor  # ring + dot + colour lens (see API below)
│  ├─ nav/Navbar           # floating pill nav, hide-on-scroll, full-screen mobile menu
│  ├─ visual/PageField     # pointer-reactive dot field + blooms (static fallback built in)
│  ├─ visual/AbstractVisual# seeded generative SVG artwork per project
│  ├─ visual/ProjectsIndex # filterable project card grid (2-up desktop, 1-up mobile)
│  ├─ home/Hero            # hero + circular portrait with floating chips & metrics badge
│  ├─ ui/                  # Reveal, AnimatedLines, Marquee, Counter, Magnetic, headers
│  ├─ Footer, BackToTop, ScrollProgress, SmoothScroll, ProcessFlow, ContactForm, FooterCrown
├─ data/portfolio.ts       # ← ALL content: copy, links, projects, services, timeline
├─ lib/                    # utils (cn, seeded PRNG), Lenis singleton
└─ types/
```

**To change anything about yourself — copy, projects, services, links, timeline — edit `src/data/portfolio.ts` only.** Components never hard-code facts.

### Theme (white is permanent; Warm Ink on request)

The whole site is driven by role-based CSS variables. White is the default theme; the Warm Ink dark look stays available for comparison via `NEXT_PUBLIC_THEME=dark` in `.env.local` (or inline: `NEXT_PUBLIC_THEME=dark npm run dev`). The overrides live in `html.theme-light` in `globals.css` — no component changes either way.

### Hero photo

The portrait is a marked placeholder. Drop the real photo into `/public` (WebP or AVIF, roughly 800×800 so the circle crop stays crisp) and swap the placeholder block in `src/components/home/HeroPhoto.tsx` for a `next/image` fill — the file lists the exact snippet. The static export ships images unoptimized, so pre-export WebP/AVIF.

## Customising the design

- **Palette / type / easing** — the `@theme` block at the top of `src/app/globals.css`. `--color-ember` is the single accent; surfaces run `void → ink → ink-2/3`; text runs `paper → mist → faint`.
- **Fonts** — `layout.tsx` (Instrument Serif for display, Inter for UI, JetBrains Mono for labels/code).
- **Motion** — entrances use the `EASE = [0.16, 1, 0.3, 1]` expo curve; durations sit between 0.4 s and 1 s. If it moves, it reveals once and settles.

### Cursor API

Drop these attributes on any element:

```html
data-cursor="view"  data-cursor-label="Read"   → ivory lens with a centred label;
                                                 diameter is computed from the
                                                 measured text width, so it can
                                                 never clip
data-cursor="invert"                           → lens inverts what's underneath
                                                 (primary buttons)
data-cursor="brand"  data-cursor-brand="github"→ lens takes the brand colour and
                                                 shows the brand logo centred
                                                 inside (github | linkedin |
                                                 whatsapp | email — the email
                                                 lens is white with the
                                                 multicolour Gmail M)
data-cursor="link"                             → ring swells (default for a/button)
data-cursor="text"                             → ring shrinks (default over prose)
data-cursor="hide"                             → cursor hides (text fields keep their caret)
```

Motion: the dot chases near-instantly, the ring trails on a critically damped spring, and both integrate with delta-time so 60/120/144 Hz displays feel identical. Pressed targets tuck in slightly. The cursor activates only on fine pointers ≥768 px, never hides the native cursor unless it is running, and is disabled entirely under `prefers-reduced-motion`.

### Project artwork

No stock images. Each project's slug seeds a deterministic PRNG (`src/lib/utils.ts`) that picks one of four pattern families in `AbstractVisual` — arcs, halftone, waves or rings. Same slug, same artwork, every build.

## Accessibility & performance

- Semantic landmarks, skip link, `aria-current` navigation, `aria-pressed` filters, labelled form fields, visible `:focus-visible` rings.
- Every animation is gated: reduced-motion visitors get instant reveals, native scrolling, a static dot field, a static terminal snapshot and the native cursor. The canvas pauses when the tab is hidden.
- No image files at all (typography, SVG and one canvas); fonts are self-hosted via `next/font` with `display: swap`.
- SEO: per-page metadata, Open Graph image generated at build (`opengraph-image.tsx`), `sitemap.xml`, `robots.txt`, Person JSON-LD.

## Decisions of note

- **Contact has no backend by design.** The form composes a prefilled email in the visitor's own mail client (`mailto:`), and WhatsApp/GitHub/LinkedIn/Email are direct links. Nothing is stored or sent anywhere else.
- **Nav hides on scroll down and returns on scroll up**; it never hides at the top of a page or while the mobile menu is open.
- Metrics shown are the brief's: **10+ projects, 5+ happy clients, 100% satisfaction**; the 24-hour response promise lives on the contact page.
