# 30 2K Glassmorphism & Bento 3D UI Icons (Transparent PNG + WebP + Interactive Web Gallery, CC0 Free Pack)

![30 2K Glassmorphism & Bento 3D UI Icons Cover](cover_1920x1080.png)

> **Free CC0 pack made with [aiboom.ai](https://aiboom.ai) — generate your own custom 2K 3D glass UI icons for `$0.085` via REST API v1 & MCP (`$9/mo` Wholesale Club — 60–80% cheaper than Higgsfield & Runway, 100% auto-refund, 45 free credits).**

**[Live Interactive Icon Gallery (Dark/Light Toggle + 1-Click Copy `<img>` & JSX) →](https://tenlyra-ai.github.io/aiboom-glass-3d-icons-cc0/)**

A cohesive, **100% CC0 Public Domain** collection of **30 Apple VisionOS / Linear / Stripe-grade 3D frosted glassmorphism UI icons** (`150` production-ready transparent files across 5 sizes/formats) engineered specifically for **Next.js, React, Tailwind CSS, Astro, Framer, Webflow, and Figma**.

- **License:** `CC0-1.0` Public Domain — free for personal, client, SaaS, agency, and commercial projects with zero attribution required.
- **Zero-Halo Dark & Light Alpha Matting:** Extracted from native `2048×2048` 2K renders using closed-form color decontamination and premultiplied Lanczos downsampling. Clean optical `84%` square grid padding across all 30 icons — zero white halos on `#070B14` dark mode and crisp sapphire/violet refraction on `#F8FAFC` light mode.
- **5 Web & Design Tiers Included (`150` Files Total):**
  - **Transparent WebP `512×512`:** avg **`31.7 KB`** (`17.9–69.4 KB` · all 30 combined = `0.93 MB`)
  - **Transparent WebP `256×256`:** avg **`13.7 KB`** (`7.5–27.1 KB` · all 30 combined = `0.4 MB`)
  - **Transparent PNG `1024×1024` (Figma / Retina Hero):** avg **`724.4 KB`** (`21.22 MB` total)
  - **Transparent PNG `512×512` & `256×256`:** full universal fallback (`5.44 MB` & `1.54 MB`)
- **Zero Text · Zero Faces · Zero Brands · Zero Watermarks:** Pure geometric 3D frosted glass icons ready to ship in any product UI.

---

## Visual Contact Sheet (All 30 Icons — Dark & Light Bento)

![All 30 Glassmorphism & Bento 3D UI Icons Contact Sheet](contact_sheet_2560x1440.jpg)

Browse, filter by category, toggle **Dark / Light / Alpha Checkerboard**, and 1-click copy **HTML `<img>`**, **React/Next.js JSX**, or download any resolution directly in the **[Live GitHub Pages Gallery](https://tenlyra-ai.github.io/aiboom-glass-3d-icons-cc0/)** (or open [`index.html`](index.html) offline).

---

## Download (`v1.0.0` GitHub Release)

Grab the complete bundle or a format-specific archive from **[GitHub Release `v1.0.0`](https://github.com/tenlyra-ai/aiboom-glass-3d-icons-cc0/releases/tag/v1.0.0)**:

| Package | Archive | Size | Contents |
|---------|---------|-----:|----------|
| **Complete PNG + WebP Bundle (Recommended)** | `aiboom-glass-3d-icons-complete-png-webp-v1.0.0.zip` | `30.44 MB` | All 30 icons in 5 tiers (150 files: PNG 1024/512/256 + WebP 512/256), interactive `index.html` gallery, React/Next.js/Astro components, Figma guide, cover & contact sheet |
| **Web Ultra-Light Bundle (WebP 512 + 256)** | `aiboom-glass-3d-icons-512px-webp-web-v1.0.0.zip` | `1.35 MB` | All 30 icons in transparent WebP `512×512` + `256×256` (60 files), React/Astro components & Tailwind snippets |
| **Figma & Design Bundle (PNG 1024px)** | `aiboom-glass-3d-icons-1024px-png-figma-v1.0.0.zip` | `22.12 MB` | All 30 icons in crisp `1024×1024` transparent RGBA PNG, cover & contact sheet |

---

## Quick Start (Copy-Paste)

### 1. Next.js / React + Tailwind CSS

Copy [`components/GlassIcon.tsx`](components/GlassIcon.tsx) (or [`.jsx`](components/GlassIcon.jsx)) and place the `icons/` directory into `public/icons/`:

```tsx
import { GlassIcon } from '@/components/GlassIcon';

export function FeatureCard() {
  return (
    <div className="group rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/60">
        <GlassIcon
          category="01_AI_And_Creative"
          slug="ai_sparkle_star"
          alt="AI Sparkle"
          size={48}
          tier="256"
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <h3 className="text-lg font-semibold text-white">AI-Powered Workflows</h3>
      <p className="mt-1 text-sm text-slate-400">Zero-halo 3D glass icons built for dark and light bento grids.</p>
    </div>
  );
}
```

### 2. Pure HTML + Tailwind CSS (WebP-First)

```html
<picture class="inline-flex">
  <source srcset="/icons/webp-512/02_Cloud_And_Dev/code_brackets_prism.webp" type="image/webp" />
  <img
    src="/icons/png-512/02_Cloud_And_Dev/code_brackets_prism.png"
    alt="Code Brackets Prism"
    width="64"
    height="64"
    loading="lazy"
    decoding="async"
    class="h-16 w-16 object-contain"
  />
</picture>
```

### 3. Astro, Framer, Webflow & Figma

- **Astro:** Drop [`components/GlassIcon.astro`](components/GlassIcon.astro) into `src/components/` (zero client JS, WebP-first `<picture>`).
- **Framer & Webflow:** Upload the `webp-512/` files (`~32 KB` avg) straight into your CMS or asset library.
- **Figma:** Drag the `png-1024/` folders straight onto your Figma canvas — see [`snippets/nextjs-tailwind-figma.md`](snippets/nextjs-tailwind-figma.md).

---

## Asset Catalog (30 Icons · 150 Files · 29.54 MB Combined)

| Tier | Resolution | Files | Avg Size | Min – Max | Total |
|------|-----------:|------:|---------:|----------:|------:|
| **WebP `512px`** | `512×512` RGBA | 30 | **`31.7 KB`** | `17.9–69.4 KB` | `0.93 MB` |
| **WebP `256px`** | `256×256` RGBA | 30 | **`13.7 KB`** | `7.5–27.1 KB` | `0.4 MB` |
| **PNG `1024px`** | `1024×1024` RGBA | 30 | **`724.4 KB`** | `309.7–1011.0 KB` | `21.22 MB` |
| **PNG `512px`** | `512×512` RGBA | 30 | **`185.7 KB`** | `91.1–271.6 KB` | `5.44 MB` |
| **PNG `256px`** | `256×256` RGBA | 30 | **`52.7 KB`** | `28.8–82.0 KB` | `1.54 MB` |

### 01 · AI & Creative (`01_AI_And_Creative`)

_Generative AI, media workflows, audio synthesis, and creative studio tools._

| # | Icon Name | Slug | WebP 512px | WebP 256px | PNG 512px | PNG 1024px |
|--:|-----------|------|-----------:|-----------:|----------:|-----------:|
| 01 | **AI Sparkle Star** | `ai_sparkle_star` | `28.2 KB` | `13.0 KB` | `138.4 KB` | `549.1 KB` |
| 02 | **Video Play Prism** | `video_play_prism` | `22.9 KB` | `10.1 KB` | `230.3 KB` | `1011.0 KB` |
| 03 | **Magic Wand** | `magic_wand` | `24.1 KB` | `10.9 KB` | `91.1 KB` | `309.7 KB` |
| 04 | **Audio Waveform Orb** | `audio_waveform_orb` | `27.5 KB` | `12.2 KB` | `209.5 KB` | `849.4 KB` |
| 05 | **Image Palette Frame** | `image_palette_frame` | `29.0 KB` | `12.5 KB` | `197.1 KB` | `823.7 KB` |
| 06 | **Robot Brain Cube** | `robot_brain_cube` | `37.7 KB` | `15.4 KB` | `247.3 KB` | `940.6 KB` |

### 02 · Cloud & Dev (`02_Cloud_And_Dev`)

_Cloud infrastructure, code editors, terminals, APIs, databases, and shipping._

| # | Icon Name | Slug | WebP 512px | WebP 256px | PNG 512px | PNG 1024px |
|--:|-----------|------|-----------:|-----------:|----------:|-----------:|
| 07 | **Cloud Upload Node** | `cloud_upload_node` | `21.5 KB` | `9.4 KB` | `138.5 KB` | `572.0 KB` |
| 08 | **Code Brackets Prism** | `code_brackets_prism` | `26.9 KB` | `12.4 KB` | `115.3 KB` | `401.4 KB` |
| 09 | **Terminal Window** | `terminal_window` | `17.9 KB` | `7.5 KB` | `210.0 KB` | `823.0 KB` |
| 10 | **API Plug Lightning** | `api_plug_lightning` | `38.9 KB` | `17.0 KB` | `155.8 KB` | `550.7 KB` |
| 11 | **Database Cylinder Stack** | `database_cylinder_stack` | `31.2 KB` | `13.4 KB` | `220.9 KB` | `907.8 KB` |
| 12 | **Rocket Launch** | `rocket_launch` | `31.5 KB` | `13.6 KB` | `166.9 KB` | `628.6 KB` |

### 03 · Security & Auth (`03_Security_And_Auth`)

_Authentication, encryption, biometrics, access passes, and trust badges._

| # | Icon Name | Slug | WebP 512px | WebP 256px | PNG 512px | PNG 1024px |
|--:|-----------|------|-----------:|-----------:|----------:|-----------:|
| 13 | **Shield Checkmark** | `shield_checkmark` | `28.9 KB` | `12.7 KB` | `198.3 KB` | `785.7 KB` |
| 14 | **Padlock Key** | `padlock_key` | `24.9 KB` | `10.6 KB` | `150.7 KB` | `577.1 KB` |
| 15 | **Fingerprint Biometric Disc** | `fingerprint_biometric_disc` | `39.3 KB` | `16.5 KB` | `259.2 KB` | `955.3 KB` |
| 16 | **Keycard Pass** | `keycard_pass` | `24.5 KB` | `10.7 KB` | `155.5 KB` | `668.3 KB` |
| 17 | **Radar Eye Scan** | `radar_eye_scan` | `35.4 KB` | `14.7 KB` | `156.7 KB` | `554.1 KB` |
| 18 | **Verified Badge Star** | `verified_badge_star` | `30.9 KB` | `14.1 KB` | `215.7 KB` | `861.4 KB` |

### 04 · Finance & Growth (`04_Finance_And_Growth`)

_Payments, SaaS analytics, billing tokens, wallets, milestones, and targets._

| # | Icon Name | Slug | WebP 512px | WebP 256px | PNG 512px | PNG 1024px |
|--:|-----------|------|-----------:|-----------:|----------:|-----------:|
| 19 | **Credit Card Glass** | `credit_card_glass` | `25.9 KB` | `11.2 KB` | `159.4 KB` | `619.7 KB` |
| 20 | **Growth Bar Chart Arrow** | `growth_bar_chart_arrow` | `30.8 KB` | `13.9 KB` | `170.7 KB` | `677.9 KB` |
| 21 | **Coin Stack Gem** | `coin_stack_gem` | `32.5 KB` | `13.7 KB` | `180.1 KB` | `693.0 KB` |
| 22 | **Wallet Vault** | `wallet_vault` | `30.1 KB` | `13.2 KB` | `223.8 KB` | `932.8 KB` |
| 23 | **Trophy Cup** | `trophy_cup` | `39.6 KB` | `16.9 KB` | `181.4 KB` | `709.1 KB` |
| 24 | **Target Bullseye** | `target_bullseye` | `57.6 KB` | `24.7 KB` | `229.6 KB` | `842.4 KB` |

### 05 · Communication & UI (`05_Communication_And_UI`)

_Messaging, notifications, scheduling, system settings, and global networks._

| # | Icon Name | Slug | WebP 512px | WebP 256px | PNG 512px | PNG 1024px |
|--:|-----------|------|-----------:|-----------:|----------:|-----------:|
| 25 | **Chat Bubble** | `chat_bubble` | `26.2 KB` | `12.0 KB` | `186.4 KB` | `772.8 KB` |
| 26 | **Paper Plane Send** | `paper_plane_send` | `25.2 KB` | `11.2 KB` | `129.7 KB` | `504.4 KB` |
| 27 | **Notification Bell** | `notification_bell` | `28.2 KB` | `12.9 KB` | `193.6 KB` | `719.1 KB` |
| 28 | **Calendar Grid** | `calendar_grid` | `30.5 KB` | `12.9 KB` | `201.9 KB` | `796.5 KB` |
| 29 | **Gear Settings Cog** | `gear_settings_cog` | `33.3 KB` | `15.2 KB` | `185.5 KB` | `720.8 KB` |
| 30 | **Global Network Globe** | `global_network_globe` | `69.4 KB` | `27.1 KB` | `271.6 KB` | `973.9 KB` |

---

## Generate Your Own Matching 3D Glass Icons

Need an icon that isn't in these 30 (e.g., Kubernetes helm, microscope, headphones, drone, or your product mascot)?

Free CC0 pack made with **[aiboom.ai](https://aiboom.ai)** — generate your own custom 2K 3D glass UI icons for **`$0.085`** via REST API v1 & MCP (**`$9/mo` Wholesale Club** — 60–80% cheaper than Higgsfield & Runway, 100% auto-refund, 45 free credits).

### License

Dedicated to the Public Domain under **[CC0 1.0 Universal](LICENSE)**. Use freely in personal, open-source, and commercial SaaS projects with zero attribution required.
