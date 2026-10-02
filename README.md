# Arpit Kanani — Engineering Portfolio

A multi-page, Swiss-minimalist software engineering portfolio built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

Designed with **white as primary and black as secondary**: zero colourful gradients, zero glassmorphism, razor-sharp 1px structural borders, square corners, monospace chrome, and generous whitespace. One accent — black — reserved for the primary action on each screen.

Two rules keep it pleasant to use:

- **Nothing moves out from under the pointer.** Hover states change colour, border, or depth — never geometry — so a click always lands where it was aimed.
- **No animation library.** The only motion is a single CSS entrance on the hero and the custom pointer.

---

## 🧭 Multi-Page Route Structure

- **`/` (Overview)**: Bold statement hero, a hairline statistics row, featured projects (`DairyFlow`, `NexusAgent`, `FluxStream`), the four service disciplines, and a collaboration banner.
- **`/about` (About & Mindset)**: Engineering narrative, a full technical matrix (frontend, backend, databases, AI/ML, tooling), a career timeline, and academic foundations.
- **`/projects` (Project Directory)**: Filterable directory with category tabs (`All`, `Full Stack`, `AI/ML`, `Backend & Systems`) and a live search input.
- **`/projects/[slug]` (Case Study Deep Dive)**: Problem analysis, architecture notes, dataflow description, measurable metrics, and adjacent-project navigation.
- **`/services` (Services Catalog)**: Numbered engineering service modules with concrete deliverables, a staged delivery workflow, and an engagement FAQ.
- **`/contact` (Get in Touch)**: Direct contact details, profile links, and an inquiry form that opens a prefilled email draft.

---

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router, Server Components + Client interactivity)
- **Language**: TypeScript 5.7
- **Styling**: Tailwind CSS v4 with a monochrome token set in `src/app/globals.css`
- **Typography**: system sans for prose, system monospace for chrome, labels, and telemetry-style figures
- **Icons**: Lucide React
- **Pointer**: a custom dot-and-ring cursor (`src/components/CustomCursor.tsx`) that replaces the system pointer on desktop. The native pointer is hidden from JavaScript only — and only while the custom one is actually on screen — so a failed script, a touch device, or a narrow window never leaves a visitor without a cursor.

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
