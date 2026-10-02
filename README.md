# Arpit Kanani — Engineering Portfolio

A multi-page software engineering portfolio built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

The design follows Apple's Human Interface Guidelines as distilled by the [apple-design skill](https://github.com/dickwu/apple-design-skill): a neutral system-gray canvas, one type family and one mono, a single accent (`#0071e3`) that always means the same thing, generous space, and motion only where it carries meaning. Cards and buttons change depth or colour on hover but never change geometry, so a click always lands where it was aimed. No gradient headline text, decorative colour washes, scrolling marquees, or animated float effects.

---

## 🧭 Multi-Page Route Structure

- **`/` (Overview)**: Hero with a plain-spoken headline, live code panel, "at a glance" stats, featured projects (`DairyFlow`, `NexusAgent`, `FluxStream`), service cards, and a dark collaboration banner.
- **`/about` (About & Mindset)**: Engineering narrative, grouped technical skill cards, and a vertical experience timeline.
- **`/projects` (Project Directory)**: Filterable directory with a segmented category control (`All`, `Full Stack`, `AI/ML`, `Backend`), live search input, and flat-black project cover cards.
- **`/projects/[slug]` (Case Study Deep Dive)**: Solid cover banner, metric tiles, problem/solution cards, tech stack, and adjacent-project navigation.
- **`/services` (Services Catalog)**: Four engineering service modules with concrete deliverables, a 4-stage delivery process, and an engagement FAQ.
- **`/contact` (Get in Touch)**: Contact detail cards, profile links, and a full inquiry form that opens a prefilled email draft.

---

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router, Server Components + Client interactivity)
- **Language**: TypeScript 5.7
- **Styling**: Tailwind CSS v4 with a custom `@theme` token system
- **Typography**: Inter (UI + display), JetBrains Mono (code), self-hosted via `next/font`
- **Motion**: CSS only — one entrance animation (`--animate-rise`) plus hover depth transitions that never move an element under the pointer
- **Icons**: Lucide React (1.75px stroke icons)
- **Cursor**: A custom dot-and-ring pointer (`src/components/CustomCursor.tsx`) that replaces the native cursor on fine pointers, tracked in a single rAF loop and disabled for touch and reduced-motion users

---

## 🖱 Design Notes

- **Pointer feedback**: every interactive element has a hover state and a visible focus ring; the custom cursor swells over interactive targets and shrinks on press.
- **Accessibility**: body text meets 4.5:1 contrast; controls meet the minimum hit size; motion is optional and never the only signal.
- **Blur**: used only on the floating navigation layer, never on content.
- **Geometry stability**: hover effects change shadow, border, and background — not position — which is what keeps clicks from being dropped.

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

---

## ✏️ Customization

All personal details, case studies, and services are centralized in a single file:
👉 **`src/data/portfolio.ts`**

Edit `src/data/portfolio.ts` to update:
- Your bio, headline, and coordinates
- Projects and case study descriptions
- Contact email, phone number, and social links
- Technical skills and proficiencies
