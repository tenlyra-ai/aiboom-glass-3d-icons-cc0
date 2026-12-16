# Next.js, Tailwind CSS, Framer, Webflow & Figma Usage Guide

All 30 icons in this CC0 pack are exported with **color-decontaminated transparent alpha** (`RGBA`) and **premultiplied Lanczos downsampling** so edges stay razor-clean on both Dark Mode (`#070B14`) and Light Mode (`#F8FAFC`) bento grids.

---

## 1. Next.js / React + Tailwind Bento Card

Copy the `icons/` folder into your project's `public/icons/` directory (or pick only `webp-512` + `webp-256` for `< 1.3 MB` total weight!).

```tsx
import { GlassIcon } from '@/components/GlassIcon';

export function FeatureBentoCard() {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl transition hover:border-sky-400/40 dark:bg-slate-900/70">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/60">
        <GlassIcon
          category="01_AI_And_Creative"
          slug="ai_sparkle_star"
          alt="AI Workflows"
          size={48}
          tier="256"
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <h3 className="text-lg font-semibold text-white">Autonomous AI Workflows</h3>
      <p className="mt-2 text-sm text-slate-400">
        Generate custom 2K glass icons on demand via REST API or MCP.
      </p>
    </div>
  );
}
```

## 2. Pure HTML + Tailwind CSS (`<picture>` WebP-first)

```html
<picture class="inline-flex">
  <source srcset="/icons/webp-512/02_Cloud_And_Dev/rocket_launch.webp" type="image/webp" />
  <img
    src="/icons/png-512/02_Cloud_And_Dev/rocket_launch.png"
    alt="Rocket Launch"
    width="96"
    height="96"
    loading="lazy"
    decoding="async"
    class="h-24 w-24 object-contain"
  />
</picture>
```

## 3. Figma & Framer

- **Figma:** Download `aiboom-glass-3d-icons-1024px-png-figma-v1.0.0.zip`, unzip, and drag the 5 category folders directly onto your Figma canvas. All 30 icons share an identical optical `84%` square grid for effortless alignment inside Auto Layout frames and Component Sets.
- **Framer & Webflow:** Download `aiboom-glass-3d-icons-512px-webp-web-v1.0.0.zip` — every WebP averages ~20–35 KB with full 8-bit alpha transparency for instant Core Web Vitals LCP.

---

Free CC0 pack made with [aiboom.ai](https://aiboom.ai) — generate your own custom 2K 3D glass UI icons for `$0.085` via REST API v1 & MCP (`$9/mo` Wholesale Club — 60–80% cheaper than Higgsfield & Runway, 100% auto-refund, 45 free credits).
