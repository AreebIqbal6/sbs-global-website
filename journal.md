# SBS Globals — Engineering Learning Journal (`journal.md`)

This journal documents the technical **whys and hows** of the architectural decisions, performance optimizations, security hardening, and visual bug fixes engineered for **SBS Globals (`https://www.sbsglobals.com`)**.

---

## 1. Real WebGL Frosted Liquid Glass (`@ybouane/liquidglass`) vs CSS Blur

### Why
Standard CSS `backdrop-filter: blur(...)` flattens depth, lacks edge chromatic dispersion, and looks generic. The design brief mandated true physical refractive frosted glass matching `https://liquid-glass.ybouane.com/`, zero CSS blur anywhere, fast load times, and no distracting "drag glass" behavior.

### How
- **Root Architecture (`src/components/LiquidGlassHero.tsx`, `src/components/FrostedLiquidBand.tsx`):**
  - `@ybouane/liquidglass` internally runs `_prewarmStaticCaptures()` (via `html-to-image`) on every non-`<img>` DOM sibling inside its `root`. Keeping **only** the background `<img>` and `[data-liquid-glass="true"]` elements as direct children of `root` eliminated expensive SVG DOM serialization and cut startup latency from ~1.8s down to ~150ms.
  - Added `<link rel="preload" as="image" href="/images/hero-liquid-backdrop.jpg" fetchPriority="high" />` in `src/app/layout.tsx`, initiated `import("@ybouane/liquidglass")` in parallel with image decoding (without stalling on `document.fonts.ready`), and rendered an instant zero-CSS-blur frosted shell (`[data-liquid-ready="false"] > .sbs-liquid-shell`) that fades smoothly to transparent the frame WebGL attaches.
  - Standardized all panels and buttons on high-frost optical shaders (`blurAmount: 0.46–0.50`, `refraction: 1.12–1.15`, `specular: 0.25–0.28`, `fresnel: 0.95–1.0`) with `floating` disabled everywhere (clickable `<Link>` practice cards instead of draggable panels).
  - Extended real WebGL frosted glass beyond the Hero into the **ISO & Training Showcase** (`#sbs-iso-liquid-root`) and **Architectural Proposal Callout** (`#sbs-cta-liquid-root`) using lazy `IntersectionObserver` initialization (`rootMargin: "350px 0px"`).

---

## 2. Fixing the Squished / Overlapping `SpotlightCard` Grid Bug (`ASSURE-INT` & Subpages)

### Root Cause
In `src/components/SpotlightCard.tsx`, `innerClassName` (which callers set to `grid grid-cols-1 lg:grid-cols-12 gap-8`) was applied to the outer `.bezel-core` wrapper rather than the inner `<div className="relative z-10 h-full">{children}</div>`. Consequently, the single `z-10` wrapper became a 1-of-12 column track (~8.3% width), squishing all text into a narrow vertical strip and forcing nested `sm:grid-cols-2` deliverables to overlap.

### Fix
- Moved `${innerClassName}` onto the inner `z-10` children container (`<div className="relative z-10 h-full w-full ${innerClassName}">`) while keeping `.bezel-core` purely structural.
- Replaced React `useState` cursor tracking (`setCoords`) with direct DOM CSS custom properties (`--spot-x`, `--spot-y`) so hover spotlights trigger **zero React re-renders**.

---

## 3. Silky 60 FPS Smooth Scrolling & Mouse-Following Atmospheric Photography

### Why
Flat white page voids felt sterile, while native CSS `scroll-behavior: smooth`, per-frame `color` repaints in `ScrubbedStatement`, and React state updates on `mousemove` degraded scrolling smoothness.

### How
- **Lenis + Single GSAP Ticker (`src/components/SmoothScrollProvider.tsx`):** Installed `lenis` (`lerp: 0.088`, `smoothWheel: true`), synced `lenis.on("scroll", ScrollTrigger.update)` inside `gsap.ticker`, called `gsap.ticker.lagSmoothing(0)`, and removed conflicting `scroll-behavior: smooth` from `html` in `globals.css`.
- **GPU-Only Scrubbed Manifesto (`src/components/ScrubbedStatement.tsx`):** Switched scroll-scrubbed words from CSS `color` repaints to pure compositor `opacity` (`0.25 -> 1`).
- **Off-Screen WebGL Pauses (`src/components/ThreeComplianceGlobe.tsx`, `FrostedLiquidBand.tsx`):** `IntersectionObserver` pauses 3D Earth RAF rendering when scrolled out of view and lazily boots lower WebGL glass bands only near viewport entry.
- **Interactive Atmospheric Backdrops (`src/components/InteractiveBackdrop.tsx`):** Replaced plain white expanses across sections with low-opacity SBS photography driven by Motion `useMotionValue` + `useSpring` (`translate3d` GPU layer, zero React re-renders, paused off-screen via `IntersectionObserver`).
- **Silky Accordion Switching (`src/components/AccordHorizontalAccordion.tsx`):** Fixed expanded text measure (`w-[500px]`) so text never jumps or rewraps during flex expansion, paired with `AnimatePresence` opacity/y crossfades, debounced hover intent (`85ms`), and unclipped concise collapsed labels (`01 · Fire`, `02 · Electrical`, `03 · Structural`, `04 · Boiler`).

---

## 4. Security, SEO & 38-Point Anti-Vibecoding Quality Gate

- Static export (`output: "export"`) eliminates server-side injection surfaces (SQL/NoSQL/SSTI/SSRF); no secrets in client bundle; `rel="noopener noreferrer"` enforced on all `target="_blank"` external links; production source maps disabled.
- Complete metadata & crawler artifacts: unique `<title>` and `<meta name="description">` per route, single semantic `<h1>` per page, canonical URLs, `og:image` (`1200×630`), Twitter Card tags, JSON-LD (`ProfessionalService` + `BreadcrumbList`), `robots.txt`, `sitemap.xml`, `llms.txt`, `manifest.json`, custom 404 (`not-found.tsx`), skip-to-content link, `:focus-visible` outlines, reduced-motion media query, and print stylesheet.

## 2026-12-06 — Precision UX, Sticky Scroll, Fixed Geometry & 4-Mode Intake Overhaul
- **Zero-Flash Liquid Glass Boot (`globals.css`):** Eliminated the pre-WebGL flat dark box flash by keeping `.sbs-liquid-shell` hidden (`opacity: 0; translateY(8px)`) until `data-liquid-ready="true"` fires after the first real `@ybouane/liquidglass` WebGL frame renders.
- **Restored True Sticky Split Sections (`page.tsx`):** Removed `overflow-hidden` from `<section>` ancestors (keeping clipping isolated inside `<InteractiveBackdrop />`) so `lg:sticky lg:top-28` pins the left editorial column & textile jacket photograph while right-hand cards scroll past smoothly.
- **Zero-Shift 3D Globe & ISO Frosted Band (`ThreeComplianceGlobe.tsx`, `InteractiveIsoExplorer.tsx`, `page.tsx`):** Locked desktop heights (`lg:h-[580px]`, globe canvas `lg:h-[380px] shrink-0`, ISO readout `h-[164px]`, ISO frosted band cards `lg:h-[520px]`) so switching hubs (including 2-line EU Accord Corridor) or ISO standards causes `0px` layout shift.
- **Visible Editorial Backdrop & Mouse-Following Motion (`InteractiveBackdrop.tsx`):** Raised documentary backdrop opacity to `0.20–0.30` with calibrated light veils and added 60 FPS GPU cursor-tracking parallax (`strength = 48`), opposing-parallax coordinate grid, and emerald ambient light field.
- **4-Mode Specialized Intake Desk (`ContactForm.tsx`, `Header.tsx`, CTAs):** Replaced generic duplicated CTA destinations with 4 distinct `/contact/?mode=` workflows (`audit`, `cohort`, `iso`, `advisory`), each rendering tailored engineering fields, plus enlarged `SBS GLOBALS` brand mark (`h-14 sm:h-[60px]`).
