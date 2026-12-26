> **Brand Kit & Strategy Owners:** Product Team + Marketing Team (Joint Owners)  
> **Approved Logos (26 Dec 2026):** **Falah Compo** — Architectural Vault Link (Canva `MAHezjGfyv0`) · **Nur Falah** — Sunrise Arch (Canva `MAHezkbalb0`) · **Falah Consultancy Limited** — Ivory Reverse Seal (Canva `MAHezle8Iao`)

# Falah Standard Brand Identity & Unified UI Design System

Version 1.0 | Applies to: **Falah Compo** (B2B), **Nur Falah** (B2C Telegram mini app), **Executive AI Course Player**, and **`falahos.my` / `developers.falahos.my`**.

One visual family, four product surfaces. Every interface shares the same palette spine, typographic voice, geometry scale, and logo rules. Surfaces differ in polarity (dark institutional vs. warm light) and density, never in identity.

---

## 1. Shared Brand Spine

### 1.1 Core Color Palette

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Obsidian Ground | `--falah-obsidian-950` | `#070A0D` | Primary dark canvas for **Falah Compo** and developer portals |
| Deep Surface | `--falah-obsidian-900` | `#0B1117` | Elevated dark cards, code frames, modals |
| Charcoal Navy | `--falah-navy-800` | `#0F172A` | Dark navigation bars, table headers, active rows |
| Slate Border | `--falah-navy-700` | `#1E293B` | Hairline dividers on dark surfaces |
| Antique Gold | `--falah-gold-500` | `#C9A84C` | Primary brand accent, focus highlights, key metrics, logo mark |
| Gold Hover | `--falah-gold-400` | `#D8BC6E` | Interactive hover state on dark backgrounds |
| Gold Soft Tint | `--falah-gold-tint` | `#C9A84C24` | Subtle gold badges, active nav pill background |
| Emerald Teal (Deep) | `--falah-teal-700` | `#0D5C54` | Secondary brand anchor, trust cues, verified states |
| Emerald Teal (Active) | `--falah-teal-600` | `#0F766E` | Primary interactive CTA on light surfaces, link emphasis |
| Teal Soft Tint | `--falah-teal-tint` | `#0F766E1F` | Positive status tint, gentle callout backgrounds |
| Warm Ivory Canvas | `--falah-ivory-50` | `#FAF7F2` | Primary light background for **Nur Falah** and editorial pages |
| Warm Sand Surface | `--falah-ivory-100` | `#F2EEE6` | Elevated cards and inset panels on light surfaces |
| Warm Stone Border | `--falah-ivory-200` | `#E8E4DC` | Subtle 1px dividers on light surfaces |
| Ink Primary | `--falah-ink-900` | `#111827` | Body text on warm ivory (contrast ratio > 14:1) |
| Ink Muted | `--falah-ink-600` | `#4B5563` | Secondary labels, captions, metadata |
| Light Text Primary | `--falah-text-light` | `#F8FAFC` | Body text on obsidian/charcoal navy (contrast ratio > 15:1) |
| Light Text Muted | `--falah-text-muted` | `#94A3B8` | Secondary labels and timestamps on dark surfaces |

### 1.2 Semantic Status Colors

| State | Foreground (Dark) | Foreground (Light) | Background Tint | Meaning |
| :--- | :--- | :--- | :--- | :--- |
| `ok` | `#2DD4BF` | `#0D5C54` | `#0F766E24` | Healthy endpoint, verified check, live release |
| `degraded` | `#E5B84B` | `#92650C` | `#C9A84C26` | Partial outage, slow upstream, caution notice |
| `down` | `#F87171` | `#991B1B` | `#DC262624` | Failed check, offline service, blocking error |
| `beta` | `#93C5FD` | `#1E40AF` | `#2563EB1F` | Public beta feature, experimental route, preview |

### 1.3 Typography Pairing

| Role | Primary Family | Fallback Stack | Weight Range | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Display / Headings | `DM Sans` | `system-ui, -apple-system, sans-serif` | 500, 600, 700 | Page titles, hero statements, section headers, KPI figures |
| UI & Body Copy | `Inter` | `system-ui, -apple-system, sans-serif` | 400, 500, 600 | Paragraphs, forms, buttons, navigation, Telegram cards |
| Code / Data / IDs | `JetBrains Mono` | `IBM Plex Mono, ui-monospace, monospace` | 400, 500 | API endpoints, JSON payloads, request IDs, pricing tables, key hashes |

**Type Scale Rules**
- Minimum body size: `14px` on desktop B2B dashboards, `15px` to `16px` on mobile B2C surfaces.
- Line height: `1.15` to `1.25` for headings, `1.5` to `1.6` for body prose, `1.45` for mono code blocks.
- Numeric alignment: always apply `font-variant-numeric: tabular-nums` inside pricing tables, status counters, prayer timers, and course progress meters.
- Letter spacing: `-0.02em` on display headings (`>= 28px`), `0.04em` uppercase on micro badges (`11px`).

### 1.4 Geometry, Spacing & Motion

- **Spacing unit:** `4px` base grid (`4, 8, 12, 16, 20, 24, 32, 40, 48, 64`).
- **Elevation:** Prefer `1px` crisp borders over heavy drop shadows. Shadows are reserved for floating modals, tooltips, and popovers.
- **Motion:** Fast and purposeful. `150ms cubic-bezier(0.2, 0, 0, 1)` for hover/focus transitions; `220ms` for drawers and accordions. Respect `prefers-reduced-motion: reduce`.

---

## 2. Product-Specific Accent Modes

All four surfaces use the same tokens, swapping polarity, border radius, and primary accent balance to match audience intent.

| Product Surface | Default Theme | Primary Accent | Corner Radius | Visual Temperament | Core Audience |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Falah Compo** (B2B Gateway & Console) | **Dark** (`#070A0D` / `#0F172A`) | Antique Gold `#C9A84C` + Emerald `#0F766E` status | Sharp (`4px` to `6px`) | Institutional, austere, precision-engineered, high information density | Systems integrators, bank engineers, technical evaluators |
| **Nur Falah** (B2C Telegram Mini App) | **Warm Light** (`#FAF7F2` / `#E8E4DC`) | Emerald Teal `#0F766E` + Gold `#C9A84C` highlights | Soft (`12px` to `16px`) | Warm, calm, mobile-first, generous tap targets (`>= 44px`), accessible | Families, young adults, daily-habit readers on Telegram |
| **Executive AI Course Player** | **Hybrid** (Dark frame `#0B1117`, Warm Ivory reading pane `#FAF7F2`) | Antique Gold `#C9A84C` progress + Teal `#0D5C54` completion | Balanced (`8px` to `10px`) | Focused, distraction-free, clear hierarchy for video, notes, and checkpoints | Executives, founders, solo builders |
| **`falahos.my` / `developers.falahos.my`** | **Dark default** (`#070A0D`), optional Light toggle (`#FAF7F2`) | Antique Gold `#C9A84C` nav/CTAs + Teal `#0F766E` links | Crisp (`6px` to `8px`) | Confident corporate umbrella linking directly to docs, demos, and SDKs | Prospective partners, developers, researchers |

### Mode Guardrails
- **Falah Compo** stays dark by default and describes the product accurately as a **self-hosted, stateless Islamic Succession Connector** (pass-through only, no customer data stored). Never use playful gradients, emojis in chrome, or pill-shaped consumer buttons.
- **Nur Falah** stays warm and readable on small mobile viewports inside Telegram WebApp. Pair every color indicator with text or an icon so status is never conveyed by color alone. Respect Telegram's `--tg-theme-*` safe-area insets without letting host overrides break brand legibility.
- **Executive AI Course Player** keeps video controls on `#070A0D` obsidian for visual contrast and long-form reading notes on `#FAF7F2` warm ivory to prevent eye fatigue.
- **Developer Portal** (`developers.falahos.my`) uses `JetBrains Mono` for all route paths, CLI snippets, SDK package names, and HTTP envelopes. Mark sample/demo outputs explicitly with a `beta` or `sample` badge.

---

## 3. Copy-Paste CSS Custom Properties (`tokens.css`)

Drop this single file into any Falah web app, mini app, or documentation site. Switch surface polarity with `data-theme="dark"` or `data-theme="light"`, and refine geometry with `data-product="compo | nur | course | portal"`.

```css
/* ==========================================================================
   Falah Unified Design System: tokens.css (v1.0)
   ========================================================================== */

:root {
  /* Core Palette Spine */
  --falah-obsidian-950: #070a0d;
  --falah-obsidian-900: #0b1117;
  --falah-navy-800: #0f172a;
  --falah-navy-700: #1e293b;
  --falah-gold-500: #c9a84c;
  --falah-gold-400: #d8bc6e;
  --falah-gold-tint: rgba(201, 168, 76, 0.14);
  --falah-teal-700: #0d5c54;
  --falah-teal-600: #0f766e;
  --falah-teal-400: #2dd4bf;
  --falah-teal-tint: rgba(15, 118, 110, 0.14);
  --falah-ivory-50: #faf7f2;
  --falah-ivory-100: #f2eee6;
  --falah-ivory-200: #e8e4dc;
  --falah-ink-900: #111827;
  --falah-ink-600: #4b5563;
  --falah-text-light: #f8fafc;
  --falah-text-muted: #94a3b8;

  /* Typography */
  --font-display: "DM Sans", system-ui, -apple-system, sans-serif;
  --font-body: "Inter", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", "IBM Plex Mono", ui-monospace, monospace;

  /* Spacing Scale (4px grid) */
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.25rem;  /* 20px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
  --space-12: 3rem;    /* 48px */

  /* Radii (default balanced; overridden by data-product) */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 10px;
  --radius-pill: 9999px;

  /* Motion */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --duration-fast: 150ms;
  --duration-base: 220ms;
}

/* Dark Theme (Default for Falah Compo, falahos.my, developers.falahos.my) */
:root,
[data-theme="dark"] {
  --bg-canvas: var(--falah-obsidian-950);
  --bg-surface: var(--falah-obsidian-900);
  --bg-elevated: var(--falah-navy-800);
  --border-subtle: var(--falah-navy-700);
  --border-strong: rgba(201, 168, 76, 0.45);
  --text-primary: var(--falah-text-light);
  --text-secondary: var(--falah-text-muted);
  --accent-primary: var(--falah-gold-500);
  --accent-primary-hover: var(--falah-gold-400);
  --accent-primary-ink: var(--falah-obsidian-950);
  --accent-secondary: var(--falah-teal-600);
  --accent-secondary-ink: #ffffff;
  --focus-ring: rgba(201, 168, 76, 0.55);

  /* Status Tokens (Dark) */
  --status-ok-fg: #2dd4bf;
  --status-ok-bg: rgba(15, 118, 110, 0.22);
  --status-ok-border: rgba(45, 212, 191, 0.35);

  --status-degraded-fg: #e5b84b;
  --status-degraded-bg: rgba(201, 168, 76, 0.18);
  --status-degraded-border: rgba(229, 184, 75, 0.38);

  --status-down-fg: #f87171;
  --status-down-bg: rgba(220, 38, 38, 0.18);
  --status-down-border: rgba(248, 113, 113, 0.38);

  --status-beta-fg: #93c5fd;
  --status-beta-bg: rgba(37, 99, 235, 0.18);
  --status-beta-border: rgba(147, 197, 253, 0.38);
}

/* Warm Light Theme (Default for Nur Falah B2C & Course Reading Pane) */
[data-theme="light"] {
  --bg-canvas: var(--falah-ivory-50);
  --bg-surface: #ffffff;
  --bg-elevated: var(--falah-ivory-100);
  --border-subtle: var(--falah-ivory-200);
  --border-strong: var(--falah-teal-600);
  --text-primary: var(--falah-ink-900);
  --text-secondary: var(--falah-ink-600);
  --accent-primary: var(--falah-teal-600);
  --accent-primary-hover: var(--falah-teal-700);
  --accent-primary-ink: #ffffff;
  --accent-secondary: var(--falah-gold-500);
  --accent-secondary-ink: var(--falah-obsidian-950);
  --focus-ring: rgba(15, 118, 110, 0.45);

  /* Status Tokens (Light) */
  --status-ok-fg: #0d5c54;
  --status-ok-bg: rgba(15, 118, 110, 0.12);
  --status-ok-border: rgba(13, 92, 84, 0.28);

  --status-degraded-fg: #92650c;
  --status-degraded-bg: rgba(201, 168, 76, 0.18);
  --status-degraded-border: rgba(146, 101, 12, 0.28);

  --status-down-fg: #991b1b;
  --status-down-bg: rgba(220, 38, 38, 0.10);
  --status-down-border: rgba(153, 27, 27, 0.26);

  --status-beta-fg: #1e40af;
  --status-beta-bg: rgba(37, 99, 235, 0.10);
  --status-beta-border: rgba(30, 64, 175, 0.25);
}

/* Product Geometry Overrides */
[data-product="compo"] {
  --radius-sm: 3px;
  --radius-md: 4px;
  --radius-lg: 6px;
}

[data-product="nur"] {
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
}

[data-product="course"] {
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
}

[data-product="portal"] {
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
}

/* ==========================================================================
   Core Component Primitives
   ========================================================================== */

body {
  background: var(--bg-canvas);
  color: var(--text-primary);
  font-family: var(--font-body);
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4 {
  font-family: var(--font-display);
  letter-spacing: -0.02em;
  line-height: 1.2;
}

code, pre, .font-mono {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 40px;
  padding: 0 var(--space-4);
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background var(--duration-fast) var(--ease-standard),
              border-color var(--duration-fast) var(--ease-standard),
              color var(--duration-fast) var(--ease-standard);
}

[data-product="nur"] .btn {
  min-height: 44px;
}

.btn:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}

.btn-primary {
  background: var(--accent-primary);
  color: var(--accent-primary-ink);
}

.btn-primary:hover {
  background: var(--accent-primary-hover);
}

.btn-secondary {
  background: var(--bg-elevated);
  border-color: var(--border-subtle);
  color: var(--text-primary);
}

.btn-secondary:hover {
  border-color: var(--border-strong);
}

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
}

.btn-ghost:hover {
  background: var(--bg-elevated);
  color: var(--text-primary);
}

/* Cards */
.card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
}

.card-elevated {
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
}

/* Inputs */
.input {
  width: 100%;
  min-height: 40px;
  padding: 0 var(--space-3);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.9375rem;
  transition: border-color var(--duration-fast) var(--ease-standard);
}

.input::placeholder {
  color: var(--text-secondary);
}

.input:focus-visible {
  outline: none;
  border-color: var(--border-strong);
  box-shadow: 0 0 0 3px var(--focus-ring);
}

/* Badges & Status Indicators */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 8px;
  border-radius: var(--radius-pill);
  border: 1px solid transparent;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
}

.badge-ok {
  color: var(--status-ok-fg);
  background: var(--status-ok-bg);
  border-color: var(--status-ok-border);
}

.badge-degraded {
  color: var(--status-degraded-fg);
  background: var(--status-degraded-bg);
  border-color: var(--status-degraded-border);
}

.badge-down {
  color: var(--status-down-fg);
  background: var(--status-down-bg);
  border-color: var(--status-down-border);
}

.badge-beta {
  color: var(--status-beta-fg);
  background: var(--status-beta-bg);
  border-color: var(--status-beta-border);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  flex-shrink: 0;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

---

## 4. Logo Usage & Clearspace Rules

### 4.1 Clearspace & Lockup Construction
- Define `1x` as the height of the core geometric mark (excluding wordmark).
- Maintain a minimum clearspace of **`0.5x` on all four sides** around the mark alone, and **`0.75x`** around the horizontal lockup (mark + wordmark).
- Horizontal lockup spacing between mark and wordmark is **`0.4x`**.
- Wordmark is set in **`DM Sans` SemiBold (600)** with `-0.02em` tracking. Always spell **Falah Compo** as two words with capital `F` and capital `C`.
- On dark backgrounds (`#070A0D` to `#0F172A`), use Antique Gold (`#C9A84C`) mark with Warm Ivory/White (`#F8FAFC`) wordmark.
- On light backgrounds (`#FAF7F2` to `#FFFFFF`), use Deep Emerald Teal (`#0D5C54`) or Obsidian (`#070A0D`) mark with Ink (`#111827`) wordmark.

### 4.2 Sizing Matrix by Surface

| Surface | Export Format | Dimensions | Variant & Background |
| :--- | :--- | :--- | :--- |
| **Telegram Avatar** (**Nur Falah** bot/channel) | PNG (opaque) | `512 x 512 px` (centered inside `68%` safe circle) | Gold `#C9A84C` or White mark on Deep Teal `#0D5C54` or Obsidian `#0B1117` |
| **Browser Favicon** | SVG + ICO (`16, 32, 48 px`) + Apple Touch PNG (`180 x 180 px`) | `32 x 32 px` canonical | Simplified single-color mark only (no wordmark), `#C9A84C` on `#070A0D` |
| **GitHub Org Icon** | PNG (opaque) | `500 x 500 px` (respect square and circle crops) | Mark only, centered with `20%` outer padding, `#C9A84C` on `#070A0D` |
| **PDF Header** (specs, commercial plans, briefs) | Vector SVG or 300 DPI PNG | `24 pt` to `28 pt` mark height (`8.5 mm` to `10 mm`) | Horizontal lockup, single ink `#0D5C54` or `#070A0D` on white/ivory page |
| **Canva Slides** (16:9 decks, title & footer) | Vector SVG | Title slide: `64 px` to `80 px` height; Footer bug: `24 px` height | Horizontal lockup top-left on cover; mark-only bottom-left on content slides |

### 4.3 Do / Don't Checklist

**Do**
- Use vector SVG source files wherever supported.
- Keep the logo high-contrast against solid `#070A0D`, `#0F172A`, `#0D5C54`, or `#FAF7F2` backgrounds.
- Use the mark-only icon for squares under `48 px` (favicons, small avatars, app dock icons).
- Pair the logo with the exact product name: **Falah Compo**, **Nur Falah**, **Iqra Times**, or **Falah OS**.

**Don't**
- Do not stretch, compress, rotate, skew, or re-draw individual strokes of the mark.
- Do not place the gold mark on pale yellow, light beige, or low-contrast photography without a solid backing plate.
- Do not add drop shadows, outer glows, bevels, neon strokes, or rainbow gradients.
- Do not merge the mark into a sentence or substitute the wordmark with a system font.
- Do not place **Falah Compo** B2B dark chrome inside **Nur Falah** B2C consumer screens, or vice versa.
