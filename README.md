# Arpit Kanani — Engineering Portfolio

A multi-page software engineering portfolio built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

Designed around a warm paper canvas with a single electric-indigo accent and a coral counterpoint: Sora for display type, Inter for prose, JetBrains Mono for code and micro-labels, layered surfaces over a fine architectural grid and colour field, a reading-progress hairline, scroll reveals, a gradient headline, and flat-black project covers carrying the project name in white.

Three rules keep it pleasant to use:

- **Nothing moves out from under the pointer.** Hover states change colour, border and depth — never geometry — so a click always lands where it was aimed.
- **No blur and no blend modes.** Nothing is composited over your content: no `backdrop-filter` glass, and the custom pointer is drawn in its own two-tone ink and white rather than a difference blend that used to repaint whatever sat underneath it.
- **No animation library.** The motion is CSS plus two small observers: one hero entrance, a slow float on the background fields, the technology marquee, and reveals that only fire once. All of it collapses under `prefers-reduced-motion`.

---

## 🧭 Multi-Page Route Structure

- **`/` (Overview)**: Gradient hero with an availability badge and code panel, a technology marquee that runs the full width of the viewport, gradient statistics, featured projects, the four service disciplines, the scroll-driven workflow, a dark case-study band, an FAQ, and a closing CTA.
- **`/about` (About & Mindset)**: Engineering narrative, a technical toolkit grouped by discipline, and a career trajectory timeline.
- **`/projects` (Project Directory)**: Filterable directory with category tabs derived from the project data (so a tab can never filter everything away) and a live search field.
- **`/projects/[slug]` (Case Study Deep Dive)**: Flat-black cover, gradient metric row, overview, a warm problem panel beside an indigo solution panel, the tech stack, and adjacent-project navigation.
- **`/services` (Services Catalog)**: Four service modules with concrete deliverables, a four-stage process, and an engagement FAQ.
- **`/contact` (Get in Touch)**: Contact detail cards, profile links, and an inquiry form with a custom keyboard-accessible subject dropdown that opens a prefilled email draft.

---

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router, Server Components + Client interactivity)
- **Language**: TypeScript 5.7
- **Styling**: Tailwind CSS v4 with a warm token set in `src/app/globals.css`
- **Typography**: Sora (display), Inter (prose), JetBrains Mono (code), self-hosted via `next/font`
- **Icons**: Lucide React
- **Pointer**: a two-tone ink ring and dot (`src/components/CustomCursor.tsx`) that stands in for the system pointer on desktop, animating by size rather than by scaling a hairline so the circle stays crisp. The native pointer is hidden from JavaScript only, and only while the custom one is actually on screen — so a failed script, a touch device, or a narrow window never leaves a visitor without a cursor.
- **Navigation**: a floating liquid bar — inset from the top and sides rather than welded to the edge — with round liquid nav buttons that ripple from the exact point you press, a scroll-progress hairline, and a `BackToTop` control that appears after the first screen. Pressing a button injects the ripple straight into the DOM instead of through state, so no render can land mid-gesture and swallow the click.
- **Workflow**: the process section performs itself as you scroll. Each stage ticks over — check, rail fill, and counter — as it reaches the middle of the viewport, so the page shows where a project stands rather than just describing it.

---

## 🚀 Getting Started

### 1. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build for Production
```bash
npm run build
```

### 3. Static Export for XAMPP
```bash
npm run xampp
```
The build is configured as a static export (`output: "export"`), so `npm run build` emits a self-contained `out/` directory. Set `NEXT_PUBLIC_BASE_PATH` when the site is served from a subfolder.

---

## ✏️ Customization

All personal details, case studies, and services are centralized in a single file:
👉 **`src/data/portfolio.ts`**

Edit `src/data/portfolio.ts` to update:
- Your bio, headline, and coordinates
- Projects and case study descriptions
- Contact email, phone number, and social links
- Technical skills and proficiencies
