<div align="center">

# Ashwin Ketheeswaran — Developer Portfolio

**AI Systems & Full-Stack Software Developer • BSc (Hons) IT Undergraduate (AI Specialization) at SLIIT**

[![Next.js](https://img.shields.io/badge/Next.js-15.5-09090B?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-059669?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-09090B?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Interactive-D97706?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Deploy with Vercel](https://img.shields.io/badge/Vercel-Ready-059669?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

[Live Portfolio](#) • [LinkedIn](https://www.linkedin.com/in/ashwin-ketheeswaran-b33317208) • [GitHub](https://github.com/AshwinK-2004) • [Contact](mailto:ashwinkashwin11@gmail.com)

</div>

---

## ✨ Overview

A tactile editorial developer portfolio engineered with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed around an original **Alabaster Daylight & Obsidian Emerald** visual system, the site pairs high-contrast editorial typography with zero-rerender motion primitives, URL-synced project case-study drawers, and static-ready SEO metadata.

---

## 🎨 Design System & Engineering Highlights

- **Tactile Editorial Aesthetic:** Dual-theme interface defaulting to **Crisp Alabaster Daylight** (`#FAFAFA`) with an instant **Obsidian Dark** (`#09090B`) toggle, accented with **Deep Emerald** (`#059669`) and **Warm Amber** (`#D97706`).
- **Typography Pairing:** Combines **Plus Jakarta Sans** (display & UI), **Caveat** (handwritten editorial lead-ins), and **JetBrains Mono** (technical tags, dates, and metrics) via `next/font/google`.
- **Zero-Rerender Spotlight Motion:** Custom `SpotlightCard` powered by Framer Motion `useMotionValue` and `useMotionTemplate` for GPU-composited cursor tracking without React state re-renders, alongside `<MotionConfig reducedMotion="user">` accessibility support.
- **URL-Synced Case-Study Drawers (`?project=<slug>`):** Clicking any project card opens an accessible, keyboard-navigable (`Escape`, `←`, `→`) case-study drawer with problem framing, architecture highlights, and shareable deep links.
- **Floating Glass Navigation & Smart Bottom Dock:** Centered top glass pill navbar (`fixed top-5`) paired with a dismissible bottom CTA dock (`fixed bottom-5`) that automatically hides via `IntersectionObserver` when the footer enters view.
- **Static-Safe Contact Flow & SEO:** Client-side **Web3Forms** submission with honeypot spam protection (`botcheck`), field validation, graceful `mailto:` fallback, JSON-LD `Person` structured data, OpenGraph cards, `/sitemap.xml`, and `/robots.txt`.

---

## 🚀 Featured Engineering & AI Builds

| Project | Domain | Core Stack | Architectural Focus |
| :--- | :--- | :--- | :--- |
| **[LoadMate](https://github.com/AshwinK-2004)** | Full-Stack / Backend | `Python` `MySQL` `REST APIs` | Agricultural cargo-matching engine with heuristic vehicle scoring, rule-based dynamic pricing, concurrency-safe MySQL row-level locking, and multilingual voice/text ingestion. |
| **[Auto Spare Pro](https://github.com/AshwinK-2004/AutoSparePro)** | Full-Stack / Database | `Java` `SQL` `MySQL` `OOP` | End-to-end vehicle spare-parts inventory and order management system backed by a normalized EER database schema. |
| **[Online Shoppers ML](https://github.com/AshwinK-2004)** | AI / Machine Learning | `Python` `Scikit-Learn` `Pandas` `NumPy` | Supervised purchasing-intention classification pipeline with missing-value verification, `np.log1p` skewness handling, and model evaluation. |
| **[ESP32 Ambient Backlighting](https://github.com/AshwinK-2004)** | Embedded / Hardware | `C++` `ESP32` `Arduino` | Real-time screen-synchronized bias lighting driven by an `ESP32-D0WD-V3` microcontroller, addressable RGB LEDs, and Prismatik integration. |

---

## 🗂️ Project Structure

```text
├── public/
│   └── images/
│       └── portrait.jpg              # Hero & navbar portrait asset
├── src/
│   ├── app/
│   │   ├── globals.css               # Alabaster/Obsidian tokens, glass-pill utilities, focus rings
│   │   ├── layout.tsx                # Fonts, ThemeProvider, OpenGraph, Person JSON-LD
│   │   ├── page.tsx                  # Main single-page editorial composition
│   │   ├── robots.ts                 # Static robots.txt generator
│   │   └── sitemap.ts                # Static sitemap.xml generator
│   ├── components/
│   │   ├── sections/                 # Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer
│   │   └── ui/                       # SpotlightCard, FloatingBottomDock, NoiseOverlay, ThemeToggle, Badge
│   ├── data/
│   │   └── portfolioData.ts          # Single source of truth for profile, projects, skills, and education
│   └── types/
│       └── portfolio.ts              # Strict TypeScript interfaces
├── .env.example                      # Environment variable template
├── .gitattributes                    # Consistent LF line endings
└── next.config.mjs                   # Image optimization & optional static export config
