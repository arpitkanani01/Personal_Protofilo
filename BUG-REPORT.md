# Bug Report — Arpit Kanani Portfolio

**Date:** 3 October 2026 · **Scope:** entire `src/`, `next.config.ts`, `scripts/`, build output in `out/`
**Method:** full code read of every file, `tsc --noEmit`, production `next build` (exit 0), inspection of the generated `out/sitemap.xml`, `out/robots.txt`, `out/index.html`, compiled CSS, and live runtime checks at 1366/1280/390 px.

> **Status update (same day):** the fixes below have since been **applied and verified** — see the fix log. The audit text below is kept as the original record.

---

## Fix log (applied & verified)

**Verification after fixing:** `tsc --noEmit` exit 0 · production build exit 0 · a second build with `NEXT_PUBLIC_BASE_PATH=/portfolio` + `NEXT_PUBLIC_SITE_URL=http://localhost` (the XAMPP scenario) exit 0, with sitemap/robots/og:image inspected in the output · mobile menu trap tested live (8× Tab wraps inside the overlay, Shift+Tab wraps back, Escape closes, focus returns to the hamburger) · `color-scheme` computed as `light` in the light theme · console clean · desktop and mobile screenshots pixel-identical to before.

| ID | Status | Where |
|---|---|---|
| H1 | ✅ Fixed | [sitemap.ts](src/app/sitemap.ts), [robots.ts](src/app/robots.ts), [deploy-xampp.mjs](scripts/deploy-xampp.mjs) — origin from `NEXT_PUBLIC_SITE_URL`, basePath respected; verified in built output for both scenarios |
| H2 | ✅ Fixed | sitemap.ts / robots.ts now read `NEXT_PUBLIC_BASE_PATH`; XAMPP build emits `http://localhost/portfolio/…` |
| H3 | ✅ Fixed | deploy script passes `NEXT_PUBLIC_SITE_URL=http://localhost` alongside the basePath |
| M1 | ✅ Fixed | [Navbar.tsx](src/components/nav/Navbar.tsx): `role="dialog" aria-modal`, Tab/Shift+Tab trap inside the overlay, focus returns to the hamburger on close |
| M2 | ✅ Fixed | [Counter.tsx](src/components/ui/Counter.tsx): real value rendered in an `sr-only` span; animated digits are `aria-hidden` decoration |
| M3 | ✅ Fixed | [globals.css](src/app/globals.css): `html.theme-light { color-scheme: light }` — verified `light` at runtime |
| M4 | ✅ Fixed | [SmoothScroll.tsx](src/components/SmoothScroll.tsx) imports `lenis/dist/lenis.css` (kills the native `scroll-behavior` clash while Lenis runs); [template.tsx](src/app/template.tsx) no longer double-scrolls |
| M5 | ⏸ Left as designed | The `display: "block"` FOIT is a documented, deliberate tradeoff — changing it would reintroduce fallback-font flash on the hero. Say the word if you'd rather have `swap`. |
| M6 | ✅ Fixed | [ContactForm.tsx](src/components/ContactForm.tsx): honest messaging with a direct email fallback link if no mail client opens |
| L1 | ✅ Fixed | [PageField.tsx](src/components/visual/PageField.tsx): eligibility re-checks on media-query changes (CustomCursor pattern) |
| L2 | ✅ Fixed | [next-env.d.ts](next-env.d.ts) removed from `.gitignore` so fresh clones typecheck (file lands in the repo on the next commit) |
| L3 | ✅ Fixed | New branded [error.tsx](src/app/error.tsx) boundary with Try again / Back home |
| L4 | ✅ Fixed | FooterWordmark announces "Arpit Kanani" via `sr-only` |
| L5 | ✅ Fixed | JSON-LD `email` is now the plain address |
| L6 | ⏸ Skipped | `next lint` script left in place — removing it would break your workflow habit; harmless until Next 16 |
| L7 | ✅ Fixed | Reduced-motion marquee row doubled so it spans wide screens |
| L8 | ✅ Fixed | Firefox gets `scrollbar-color` / `scrollbar-width: thin` |
| L9 | ✅ Fixed | Magnetic buttons no longer lean under reduced motion |
| L10 | ✅ Fixed (partial) | Sitemap URLs now carry trailing slashes; the no-JS footer clock `—` remains (a live clock can't render server-side) |

**Note for future domain changes:** when the site moves to a real domain (e.g. Vercel/GitHub Pages), set `NEXT_PUBLIC_SITE_URL` to it at build time — every URL then follows automatically.

---

## Summary

| Severity | Count | One-line gist |
|---|---|---|
| 🔴 High | 3 | The production build publishes `localhost:3000` URLs for sitemap, robots and social-sharing images |
| 🟠 Medium | 6 | Mobile-menu a11y, "0+" metrics in the HTML, `color-scheme` conflict, Lenis/CSS conflict, font FOIT, mailto-only form |
| 🟡 Low | 10 | Smaller robustness / a11y / hygiene nits |
| ✅ Verified OK | 15+ | Areas audited and found sound (list at the end) |

The three High bugs are the "can't see it easily" ones: **the site previews perfectly and every check passes, but the moment it is deployed for real, SEO and social sharing silently break.**

---

## 🔴 High

### H1. Sitemap, robots.txt and og:image all point to `http://localhost:3000`
- **Files:** [src/app/layout.tsx:47](src/app/layout.tsx#L47) (`siteUrl` fallback), [src/app/sitemap.ts:8](src/app/sitemap.ts#L8), [src/app/robots.ts:6](src/app/robots.ts#L6)
- **Evidence (from the actual production build in `out/`):**
  - `out/sitemap.xml` — every `<loc>` is `http://localhost:3000/…`
  - `out/robots.txt` — `Sitemap: http://localhost:3000/sitemap.xml`
  - `out/index.html` — `property="og:image" content="http://localhost:3000/opengraph-image?…"`
- **What breaks:** submit the sitemap to Google and you are telling it to crawl your own machine; sharing the site on WhatsApp/LinkedIn/Twitter shows no preview image because the og:image URL doesn't exist publicly.
- **Why it's invisible:** `metadataBase` only affects meta tags; the site renders perfectly and the build exits 0. The bug only appears in the *output artifacts*.
- **Fix direction (not applied):** set `NEXT_PUBLIC_SITE_URL` at build time to the real domain (e.g. your GitHub Pages / XAMPP host URL).

### H2. Sitemap / robots ignore `NEXT_PUBLIC_BASE_PATH`
- **Files:** [src/app/sitemap.ts](src/app/sitemap.ts), [src/app/robots.ts](src/app/robots.ts), [next.config.ts:9](next.config.ts#L9)
- **What breaks:** your own XAMPP deploy path (`scripts/deploy-xampp.mjs`) builds with `NEXT_PUBLIC_BASE_PATH=/portfolio`, so the site really lives at `http://host/portfolio/…`. The generated sitemap URLs (`http://localhost:3000/about`) are missing both the real host **and** the `/portfolio` prefix — every URL would 404 for crawlers. The robots.txt sitemap pointer has the same problem.
- **Why it's invisible:** Apache serves the site fine; only crawlers get wrong URLs. You'd never notice without checking Search Console or the XML by hand.

### H3. The XAMPP deploy script doesn't pass `NEXT_PUBLIC_SITE_URL`
- **File:** [scripts/deploy-xampp.mjs:19-23](scripts/deploy-xampp.mjs#L19-L23)
- **What breaks:** the script sets `NEXT_PUBLIC_BASE_PATH=/portfolio` but not `NEXT_PUBLIC_SITE_URL`, so H1 is *guaranteed* on every XAMPP deploy. Even if you later fix the env var, H2 still breaks the sitemap paths.
- **Fix direction (not applied):** pass both env vars in the script, and make sitemap/robots read `NEXT_PUBLIC_BASE_PATH`.

---

## 🟠 Medium

### M1. Mobile menu: no focus trap, no dialog semantics, no focus return
- **File:** [src/components/nav/Navbar.tsx](src/components/nav/Navbar.tsx) (mobile menu effect)
- **What happens:** opening the collapsed menu moves focus to the first link ✓ and Escape closes ✓ — but **Tab can walk out of the overlay** onto the page content behind it (which is visually hidden under a full-screen layer), the overlay has no `role="dialog"` / `aria-modal="true"`, and closing (X button or link click) never returns focus to the hamburger button.
- **Why it's invisible:** mouse/touch users never notice; it only affects keyboard and screen-reader users.
- **Verified:** code inspection — the keydown handler only handles `Escape`; no `Tab` handling, no ref to the trigger button.

### M2. The animated metrics render as "0+" in the HTML that crawlers and screen readers get
- **File:** [src/components/ui/Counter.tsx:22](src/components/ui/Counter.tsx#L22) (`useState(reduced ? String(value) : "0")`)
- **What happens:** the server-rendered HTML for "10+ Projects built / 5+ Happy clients / 100% Satisfaction" contains **0+** until JavaScript runs and the counters animate in. Search engines, screen-reader users, and anyone with JS failing see **0+ Projects built**. (Confirmed in the accessibility tree: all three counters read "0" before scrolling into view.)
- **Why it's invisible:** by the time a human scrolls there, the animation has fixed it.

### M3. `color-scheme: dark` is hardcoded while the site ships its light theme
- **Files:** [src/app/globals.css:107](src/app/globals.css#L107) (`html { color-scheme: dark; }`) vs [src/app/layout.tsx:89](src/app/layout.tsx#L89) (`viewport.colorScheme: "light"`)
- **Evidence:** compiled CSS in `out/_next/static/css/*.css` contains `color-scheme:dark`; the built `<html>` has `theme-light` class. The CSS rule wins over the meta tag.
- **What breaks:** in the light theme, native browser UI (form control defaults, autofill styling, scrollbars in non-styled contexts, iOS input zoom chrome) still renders in dark mode. Mostly cosmetic today because inputs are custom-styled — but it will bite with any future native control (date pickers, selects, autofill highlight).
- **Why it's invisible:** no current component relies on the UA stylesheet's color scheme.

### M4. Lenis conflict: native `scroll-behavior: smooth` + missing Lenis stylesheet
- **Files:** [src/app/globals.css:108](src/app/globals.css#L108) (`scroll-behavior: smooth`), [src/components/SmoothScroll.tsx](src/components/SmoothScroll.tsx) (no `lenis/dist/lenis.css` import)
- **What happens:** Lenis documentation explicitly requires native smooth scrolling to be off; its stylesheet also pins `scroll-behavior: auto` while active. Here the CSS still says `smooth`, and [src/app/template.tsx:19-23](src/app/template.tsx#L19-L23) calls *both* `lenis.scrollTo(0, { immediate: true })` **and** `window.scrollTo(0, 0)` on every route change — the native smooth scroll and Lenis' instant jump can fight, producing a visible scroll fight/jank on navigation for some users.
- **Why it's invisible:** on a fast desktop the two settle within a frame; on slower machines or during the page transition you can get a small jump-back glitch that looks random.

### M5. Hero headline is invisible until the serif font loads (FOIT by choice)
- **File:** [src/app/layout.tsx:33-40](src/app/layout.tsx#L33-L40) (`display: "block"` on Instrument Serif)
- **What happens:** `display: block` blocks text paint for up to ~3 s on slow connections — the site's biggest, most important text (the h1) is blank first. The comment says it's deliberate (no fallback-metric flash), but on a throttled phone the hero reads empty on first visit.
- **Why it's invisible:** on your machine the font is cached and loads instantly.

### M6. Contact form is mailto-only and reports success unconditionally
- **File:** [src/components/ContactForm.tsx:24-38](src/components/ContactForm.tsx#L24-L38)
- **What happens:** submit builds a `mailto:` URL. On a machine with no configured mail client (many Windows/Android users) **nothing happens** — and the "Opening your mail app…" success message still appears, so the visitor believes it sent. Long messages with special characters also bloat the URL (some clients truncate ~2000 chars).
- **Why it's invisible:** on your own PC the mail client opens, so it always looks like it works. The no-backend design is documented on the page — but the unconditional success message is misleading.

---

## 🟡 Low

1. **PageField ignores media-query changes** — [src/components/visual/PageField.tsx:41-46](src/components/visual/PageField.tsx#L41-L46): the fine-pointer / ≥768 px checks run once at mount. A desktop→tablet resize or OS pointer change leaves the canvas animation running in a state it was meant to skip. (The CustomCursor *does* listen for these changes — the two components are inconsistent.)
2. **`next-env.d.ts` is gitignored** — [.gitignore](.gitignore): a fresh clone fails `tsc --noEmit` until the first `next dev`/`build` regenerates it. CI or a new machine hits this.
3. **No `error.tsx`** — an uncaught client-side error shows Next's default white error screen instead of an on-brand recovery page ([src/app/](src/app) has none).
4. **Footer wordmark is fully `aria-hidden` with no text alternative** — [src/components/FooterWordmark.tsx](src/components/FooterWordmark.tsx): the giant "ARPIT KANANI" is silent to screen readers (the name is still in `<title>` and meta, so impact is small).
5. **JSON-LD `email` uses a `mailto:` prefix** — [src/app/layout.tsx:99](src/app/layout.tsx#L99): schema.org expects the plain address (`kananiarpit01@gmail.com`); most parsers cope, strict ones don't.
6. **`next lint` script is deprecated** — [package.json](package.json): Next 15.5 warns; removed in Next 16.
7. **Marquee (reduced-motion branch) doesn't duplicate its row** — [src/components/ui/Marquee.tsx:117-124](src/components/ui/Marquee.tsx#L117-L124): with few items the single row may not span wide screens, unlike the animated branch which loops. Cosmetic, reduced-motion only.
8. **Scrollbar styling is WebKit-only** — [src/app/globals.css:132-142](src/app/globals.css#L132-L142): Firefox gets the default scrollbar.
9. **Magnetic buttons ignore `prefers-reduced-motion`** — [src/components/ui/Magnetic.tsx](src/components/ui/Magnetic.tsx): the lean animation still runs for reduced-motion visitors (small amplitude, but it's motion).
10. **Sitemap URLs lack trailing slashes** — the site serves `/about/` (`trailingSlash: true`) but the sitemap lists `/about`; crawlers take a redirect hop per URL. Also the footer clock shows "—" permanently for no-JS visitors ([src/components/Footer.tsx:31](src/components/Footer.tsx#L31)).

---

## ✅ Audited and found OK

For "nothing remaining" confidence — these were checked explicitly and are **not** bugs:

- **React correctness:** every `.map()` has keys (all previous key-warnings fixed and confirmed gone from the console); hooks have correct dependency arrays and cleanup (`SmoothScroll`, `PageField`, `CustomCursor`, `FooterWordmark`, `Marquee` all cancel their RAF loops and remove listeners on unmount).
- **`projects/[slug]` routing:** async `params` (Next 15 style), `generateStaticParams` covers all 4 slugs, `notFound()` fallback correct, "next project" modulo wrap safe.
- **Console:** zero errors/warnings across `/`, `/about`, `/projects`, `/projects/[slug]`, `/services`, `/contact` (dev overlay clean).
- **TypeScript:** `tsc --noEmit` exit 0. **Production build:** `next build` exit 0, all 15 pages prerendered, static export succeeded.
- **External links:** all `target="_blank"` carry `rel="noopener noreferrer"`; `tel:` and `wa.me` formats are valid; WhatsApp URL includes a prefilled message.
- **Security:** `dangerouslySetInnerHTML` used only for static JSON-LD (no user input); no `eval`/`innerHTML` anywhere else.
- **Reduced motion:** honored in SmoothScroll, CustomCursor, AnimatedLines, Reveal, Counter, Hero, FooterWordmark, plus the global CSS kill-switch. (Only Magnetic misses it, see L9.)
- **Touch/no-JS floors:** custom cursor and interactive background both degrade to native behaviour if JS never runs; the custom cursor never hides the native one unless its script mounted.
- **Mobile bar/menu:** bar fits 390 px with no horizontal scroll (body has `overflow-x: clip` as a backstop), menu opens/closes, body scroll locks, Escape works.
- **Data integrity:** `phoneHref` is defined, so `tel:` links are correct (no `tel:undefined`); footer `Local time` uses the real `Asia/Kolkata` zone; stats/projects arrays consistent with their renderers.
- **Build hygiene:** `out/`, `.next/`, `node_modules/`, `*.tsbuildinfo` all correctly ignored; `404.html` exists in the export so the XAMPP `.htaccess` ErrorDocument target is valid.

---

## Suggested fix order (when you're ready — nothing was changed)

1. H1 + H2 + H3 together — one session: real domain in `NEXT_PUBLIC_SITE_URL`, read `NEXT_PUBLIC_BASE_PATH` in sitemap/robots, pass both in `deploy-xampp.mjs`.
2. M1 (focus trap + focus return) — biggest real-people impact per line of code.
3. M2 — render the final number in a `noscript`/static span or start counters from the real value with CSS-only reveal.
4. M3 + M4 — small CSS/config fixes.
5. The 🟡 list opportunistically.
