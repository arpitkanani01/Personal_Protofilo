# Arpit Kanani — High-End Engineering Portfolio

A multi-page, Swiss-minimalist software engineering portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

Designed with **White as Primary** and **Black as Secondary**, strictly adhering to the Anti-Slop Design Protocol (zero colorful gradients, zero glassmorphism, razor-sharp 1px structural borders, and high-density telemetry).

---

## 🧭 Multi-Page Route Structure

- **`/` (Overview)**: High-impact 70/30 asymmetric hero, live operational telemetry, featured projects (`DairyFlow`, `NexusAgent`), 4 architectural axioms, and direct collaboration banner.
- **`/about` (About & Mindset)**: Engineering narrative, full-spectrum technical matrix (Languages, Frontend, Backend, AI/ML, DevOps), career trajectory timeline, and academic foundations.
- **`/projects` (Project Directory)**: Filterable directory with category tabs (`All`, `Full Stack`, `AI/ML`, `Backend & Systems`), search query input, and project cards.
- **`/projects/[slug]` (Case Study Deep Dive)**: Detailed case studies with problem analysis, architectural blueprints, ASCII dataflow topologies, and measurable metrics.
- **`/services` (Services Catalog)**: 5 core engineering service modules with concrete deliverables, 5-stage engineering workflow protocol, and engagement FAQ.
- **`/contact` (Direct Uplink)**: Encrypted direct inquiry form, 1-click email copy, instant WhatsApp channel, and verified GitHub & LinkedIn links.

---

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router, Server Components + Client interactivity)
- **Language**: TypeScript 5.7
- **Styling**: Tailwind CSS v4 with custom monochrome tokens
- **Animation**: Framer Motion (magnetic hover physics, spring transitions, custom difference cursor)
- **Icons**: Lucide React (clean 1.5px stroke icons)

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

All personal details, case studies, services, and telemetry are centralized in a single file:
👉 **`src/data/portfolio.ts`**

Edit `src/data/portfolio.ts` to update:
- Your bio, headline, and coordinates
- Projects and case study descriptions
- Contact email, phone number, and social links
- Technical skills and proficiencies
