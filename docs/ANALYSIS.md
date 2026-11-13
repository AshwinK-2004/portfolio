# Reverse Engineering Analysis: `https://kavindu-dev.web.app/`

> **Note on Methodology**: This analysis was conducted using the REA (Reverse Engineer Anything) MCP browser capture tool suite (CDP / Playwright headless scenario engine). The target was passively observed without form submissions, authentication, or intrusive probing. All extracted data is treated strictly as analytical reference.

---

## 1. Visual Capture & Viewports

Visual captures were recorded at both desktop and mobile viewports with animations settled:

* **Desktop Viewport (1440x900px, 1x DPR)**:
  Saved to [desktop_1440.png](file:///C:/Users/Ashwin/Desktop/Protfolio/docs/screenshots/desktop_1440.png) (SHA-256 verified)
* **Mobile Viewport (390x844px, 2x DPR)**:
  Saved to [mobile_390.png](file:///C:/Users/Ashwin/Desktop/Protfolio/docs/screenshots/mobile_390.png) (SHA-256 verified)

---

## 2. Infrastructure & Hosting Analysis

| Layer | Technology Observed | Evidence |
| :--- | :--- | :--- |
| **Domain & CDN** | Firebase Hosting (`web.app` domain) | Network response headers: `vary: x-fh-requested-host, accept-encoding`, `x-served-by: cache-bom-...`, Fastly/Google edge cache |
| **Transport** | HTTP/2 / HTTP/3 (QUIC) | `alt-svc: h3=":443"` header observed in network trace |
| **Compression** | Brotli (`br`) | `content-encoding: br` on document and script transfers |
| **Static Export** | Static Site Generation (SSG) | Full HTML rendered with pre-populated DOM; client hydration via `_next/static/chunks/` |

---

## 3. Framework & Core Architecture

| Component | Library / Tool | Evidence |
| :--- | :--- | :--- |
| **Core Framework** | Next.js (App Router) | Script bundles: `app/layout-*.js`, `app/page-*.js`, `main-app-*.js`, `data-precedence="next"` on CSS links |
| **Runtime / UI** | React 18 / 19 | Standard React fiber root and hydration markers in DOM |
| **Iconography** | `@tabler/icons-react` + inline SVGs | Identifiers in chunk `page-61d552f200d9ca28.js` and inline SVG symbols |
| **Analytics** | Google Analytics / Tag Manager | Script tag: `https://www.googletagmanager.com/gtag/js?id=G-L7GNC850NZ` |

---

## 4. Animation & Interaction Techniques

Through static code analysis of the extracted bundles, the following libraries and mechanics were identified:

### A. Framer Motion
* **Evidence**: Detected in bundles `156-5045805c731d3703.js`, `4bd1b696-1d022407bb2f0a10.js`, and `517-6a69c1a17cbcb0fe.js`.
* **Usage**:
  * Spring-physics hover effects on project cards and interactive buttons.
  * Staggered entrance animations when components mount.
  * Layout transitions using `layout` and `AnimatePresence`.

### B. Scroll Triggers & AOS
* **Evidence**: Detected in bundle `page-61d552f200d9ca28.js`.
* **Usage**:
  * Triggering opacity and translate transforms as sections enter the viewport via `IntersectionObserver` / scroll listeners.

### C. Advanced SVG Glassmorphism & Displacement Maps
* **Evidence**: Eight distinct `<filter id="glass-filter--r*-">` elements in the DOM containing `<feImage>` with embedded SVG displacement maps.
* **Mechanism**:
  * Uses SVG `feDisplacementMap` to simulate optical refraction at the edges of floating cards and the navbar.
  * Combined with `color-interpolation-filters="sRGB"` to prevent color clipping during refraction.

### D. Tactile Paper / Grain Texture
* **Evidence**: `<filter id="paper-noise">` present in the root DOM tree:
  ```xml
  <filter id="paper-noise">
    <feTurbulence type="turbulence" baseFrequency="0.32" numOctaves="4" stitchTiles="stitch" />
    <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 0" />
  </filter>
  ```
* **Effect**: A fixed background overlay layer renders this noise pattern to give the digital UI an organic, matte paper-like feel.

### E. Gradual Blur (Progressive Backdrop Filter)
* **Evidence**: `<style id="gradual-blur-styles">` and `.gradual-blur` classes.
* **Mechanism**: Multi-stage linear gradient masking with staggered `backdrop-filter: blur(...)` creating smooth vanishing gradients at the top and bottom of scroll areas.

---

## 5. Page Layout & Content Architecture

The document outline reveals a single-page storytelling structure:

1. **Floating Glass Pill Navbar** (`<nav>` inside sticky container):
   - Centered floating pill with `rounded-full`, backdrop blur, and border.
   - Quick jump anchors: *Projects*, *Education*, *Connect*.
   - Call to Action (CTA): *Book a call* button.
   - Mobile: Responsive hamburger toggle expanding full menu.
2. **Hero Section**:
   - Persona avatar with animated status ring.
   - Welcome intro: `"Hello, I'm Kavindu"`.
   - Core tagline and focus areas.
   - Social link shortcuts (LinkedIn, GitHub, YouTube, Instagram).
   - High-level metric counters (e.g. `40+`, `90+`).
3. **Philosophy Banner**:
   - Emphasized typography quote with inline graphical pill chips (*Heart*, *Gemini*, *Rocket* icons).
4. **Featured Projects Grid** (`#projects`):
   - Card-based showcase with tags, live link previews, and repository buttons.
   - Subtle hover elevation and border illumination.
5. **Tech Stack & Capabilities** (`#techstack`):
   - Categorized skills matrix (Frontend, Backend, AI/Cloud, Tools) using badge pills.
6. **Academic & Education Journey** (`#education`):
   - Vertical timeline mapping degrees, certifications, and institutions.
7. **Volunteering & Community** (`#volunteering`):
   - Mentorship roles and student organization badges (IEEE, SLIIT FOSS, Gavel Club).
8. **Featured Writing / Blog** (`#blog-section`):
   - Highlight cards for articles and thoughts.
9. **Contact & Collaboration** (`#contact`):
   - Direct CTA, contact pathways, and availability status.
10. **Footer**:
    - Copyright, secondary links, and back-to-top anchor.

---

## 6. Design System Tokens (Observed)

### A. Typography
* **Primary Sans**: `Geist` (`font-family: "Geist", "Geist Fallback", system-ui, sans-serif`)
* **Monospace**: `Geist Mono` (`font-family: "Geist Mono", monospace`)
* **Hierarchy**:
  * Hero Title (`h1`): `clamp(2.5rem, 5vw, 4rem)`, font weight 700
  * Section Headers (`h2`): `1.75rem` - `2.25rem`, font weight 600
  * Card Titles (`h3`): `1.125rem` - `1.25rem`, font weight 600
  * Body Text: `0.95rem` - `1rem`, line-height `1.6`, muted gray
  * Badges & Microcopy: `0.75rem` - `0.85rem`, uppercase tracking

### B. Color Tokens
* **Base Background**: Neutral high-contrast white `#ffffff` with subtle neutral light-gray background layers `#f9fafb`.
* **Dark Surfaces**: `#09090b` / `#18181b` for dark elements.
* **Text Primary**: `#0f172a` (slate-900)
* **Text Muted**: `#64748b` (slate-500)
* **Accent / Focus**: `#007AFF` (Apple/iOS System Blue focus ring)
* **Borders**: Subtly transparent borders `rgba(0, 0, 0, 0.08)` and `rgba(255, 255, 255, 0.1)`.

### C. Spacing & Rhythm
* Layout rhythm: `gap-32` (`8rem`) between major sections on desktop; scaled down to `gap-16` (`4rem`) on mobile.
* Content container: Max width constrained to `max-w-4xl` (`56rem`) and `max-w-2xl` (`42rem`) for readable reading line-lengths.

---

## 7. SEO & Accessibility (a11y) Findings

### SEO Highlights
* **Semantic Meta Tags**: Complete OpenGraph (`og:title`, `og:description`, `og:image`, `og:type`) and Twitter Cards (`twitter:card="summary_large_image"`).
* **JSON-LD Structured Data**: Found multiple `<script type="application/ld+json">` tags providing schema definitions for Person, WebSite, and Profile.
* **Meta Viewport**: Standard responsive configuration `width=device-width, initial-scale=1`.

### Accessibility Observations
* Accessible landmarks present (`<nav>`, `<main>`, `<footer>`).
* Interactive elements have explicit `aria-label` or accessible text (e.g. `button "Toggle navigation"`, `button "Visit my GitHub"`).
* Focus ring styling: `focus-visible:outline-2 focus-visible:outline-[#007AFF] focus-visible:outline-offset-2`.

---

## 8. Uncertainties & Limitations

* **Server-side functions**: Because the site is statically hosted on Firebase Hosting, any backend integrations (such as contact form submission handling) likely delegate to a serverless function, Formspree, or Firebase Cloud Function; exact backend code cannot be observed from client bundles.
* **Original unminified Framer Motion variant configs**: While Framer Motion is confirmed in the vendor chunks, specific spring damping/stiffness values are compiled into binary bundles and are deduced from runtime visual motion behavior.
