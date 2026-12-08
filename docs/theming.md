# Theming

Everything visual is a CSS custom property. Override tokens on `:root` (global) or on a subtree
(a single campaign page, an embedded tool) and every component follows.

## Where tokens live

`src/styles/tokens.css` (shipped as `dist/tokens.css`). The file has four groups:

1. **Brand swatches** — `--cui-color-navy`, `--cui-color-teal`, `--cui-color-yellow`, …
2. **Semantic aliases** — what components actually consume: `--cui-text`, `--cui-heading`,
   `--cui-bg`, `--cui-surface`, `--cui-primary`, `--cui-accent`, `--cui-link`, `--cui-border`, …
3. **Typography, spacing, shape, motion, layering** — `--cui-font-*`, `--cui-fz-*`, `--cui-space-*`,
   `--cui-radius-*`, `--cui-shadow-*`, `--cui-duration-*`, `--cui-z-*`.
4. **Component tokens** — `--cui-btn-radius`, `--cui-btn-font-weight`, `--cui-dropdown-bg`,
   `--cui-card-accent`, `--cui-stat-card-accent`, `--cui-quote-accent`,
   `--cui-floating-*`.

The base layer sets `html { font-size: 62.5% }` so `1rem = 10px`; the type and space scales are
written for that root. If you change it, scale the `--cui-fz-*` and `--cui-space-*` tokens at the
same time, or the whole layout grows/shrinks proportionally.

The complete list is in the source file; the most useful ones:

| Token | Default | Used for |
| --- | --- | --- |
| `--cui-color-navy` | `#001d35` | Headings, body ink, primary fill |
| `--cui-color-teal` | `#02767f` | Links, focus ring, secondary accent |
| `--cui-color-yellow` | `#ffed3e` | Accent fill (CTA, highlight) |
| `--cui-primary` | navy | Primary button, active tab/page, checked box, tooltip |
| `--cui-accent` | yellow | Accent button, badge, underline on hover |
| `--cui-link` | teal | Links |
| `--cui-bg` / `--cui-surface` / `--cui-surface-raised` | white | Page, in-flow boxes, floating boxes |
| `--cui-text` / `--cui-text-muted` / `--cui-heading` | navy / `#4c5c6c` / navy | Ink |
| `--cui-border` / `--cui-border-strong` / `--cui-border-control` | ink tints / navy / `#758592` | Dividers, emphasis, control outlines (3:1) |
| `--cui-radius-sm/md/lg/pill` | 4/7/10/999px | Corners |
| `--cui-font-sans` / `--cui-font-serif` / `--cui-font-mono` | system stacks | Type |
| `--cui-container-max` | 1248px | `.cui-container` |
| `--cui-gutter` | 2.4 × base font size | Container padding |
| `--cui-focus-ring` | teal | `:focus-visible` ring |

## Reskin example

```css
:root {
  /* One brand colour, a warmer accent, a rounder shape */
  --cui-color-navy: #102a43;
  --cui-color-teal: #00695c;
  --cui-color-yellow: #ffd166;

  /* Or override semantic roles directly */
  --cui-primary: #102a43;
  --cui-primary-hover: #1f3a56;
  --cui-link: #00695c;
  --cui-link-hover: #004d40;
  --cui-focus-ring: #00695c;

  --cui-radius-md: 10px;
  --cui-btn-radius: 999px;
  --cui-font-sans: 'Your Sans', system-ui, sans-serif;
  --cui-container-max: 1120px;
}
```

**Check contrast after changing colors.** The defaults are chosen so text pairs meet WCAG 2.2 AA
(4.5:1) and control outlines meet 3:1. If you replace a fill, also replace the matching
`*-contrast` token (for example `--cui-primary-contrast`, `--cui-accent-contrast`) and verify with
WebAIM Contrast Checker or the browser dev tools.

## Dark mode

Three states, set on `<html>`:

```html
<html data-cui-mode="light"> <!-- or no attribute: light -->
<html data-cui-mode="dark">  <!-- forced dark -->
<html data-cui-mode="auto">  <!-- follows prefers-color-scheme -->
```

The JS helpers manage the attribute:

```js
import { setColorMode, getColorMode, toggleColorMode } from 'civic-ui-components'

setColorMode('dark')
toggleColorMode()
getColorMode() // 'light' | 'dark' | 'auto'
```

A button with `data-cui-color-mode-toggle` toggles light/dark and keeps `aria-pressed` in sync:

```html
<button class="cui-btn cui-btn--ghost cui-btn--md" type="button" data-cui-color-mode-toggle aria-pressed="false">
  Dunkles Design
</button>
```

Persisting the choice is deliberately left to the host app:

```js
const stored = localStorage.getItem('color-mode')
if (stored) setColorMode(stored)
document.addEventListener('civicui:colormode', (event) => {
  localStorage.setItem('color-mode', event.detail.mode)
})
```

The dark token set overrides semantic surfaces (page, cards, borders, links, focus, shadows) and
status tints. It is a separate palette, not an automatic filter.

## Dark bands

A navy band inside a light page (hero, footer, CTA) uses the dark-band tokens:

```html
<section class="cui-section cui-section--dark">…</section>
<!-- or -->
<div data-cui-theme="dark">…</div>
```

Inside it, headings become white, links become sky, outline/ghost buttons switch to light ink and
cards/inputs get dark surfaces. Do not put `data-cui-mode="dark"` on a band; that forces the whole
page palette.

## Fonts

IBM Plex Sans is the intended UI face and sits first in the default stack:

```css
--cui-font-sans: 'IBM Plex Sans Variable', 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
--cui-font-serif: 'Source Serif 4', Cambria, Georgia, 'Droid Serif', serif;
--cui-font-mono: 'IBM Plex Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
```

The package ships **no font files** (the original font kit was ~800 kB across 25 files). Without an
`@font-face` the browser falls back to the system faces. There are three ways to get the real IBM
Plex look without adding those files to this package.

### A. Fontsource (recommended, zero font bytes here)

Install the two Fontsource packages and import the optional entry **after** the stylesheet:

```bash
npm install @fontsource-variable/ibm-plex-sans @fontsource/ibm-plex-mono
```

```js
import 'civic-ui-components/style.css'
import 'civic-ui-components/fonts.css'
```

`fonts.css` contains only package `@import`s:

```css
@import '@fontsource-variable/ibm-plex-sans/wght.css';
@import '@fontsource/ibm-plex-mono/latin-400.css';
@import '@fontsource/ibm-plex-mono/latin-600.css';
```

Your bundler resolves those imports. Fontsource’s variable family is named `IBM Plex Sans Variable`,
which is why that alias is first in `--cui-font-sans`; the static `IBM Plex Mono` family matches the
mono stack. The browser downloads only the Latin subset it renders: ~46 kB variable Sans, plus
~15 kB per Mono weight. No runtime request to a third party, and no font bytes in this package.

### B. Self-host

Download the same three Latin files from Fontsource (or take them from the original project’s
`src/assets/fonts/`) and put them in your `public/fonts/` directory:

```css
@font-face {
  font-family: 'IBM Plex Sans Variable';
  font-style: normal;
  font-weight: 100 700;
  font-display: swap;
  src: url('/fonts/ibm-plex-sans-latin-wght-normal.woff2') format('woff2-variations');
}

@font-face {
  font-family: 'IBM Plex Mono';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('/fonts/ibm-plex-mono-latin-400-normal.woff2') format('woff2');
}

@font-face {
  font-family: 'IBM Plex Mono';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url('/fonts/ibm-plex-mono-latin-600-normal.woff2') format('woff2');
}
```

All IBM Plex cuts are SIL OFL; keep the license text next to the files. This works in plain HTML,
with import maps and behind a strict CSP, because there is no runtime third-party request.

### C. CDN (prototypes only)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource-variable/ibm-plex-sans@5/wght.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-mono@5/latin-400.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-mono@5/latin-600.css" />
```

This is convenient for a quick demo, but it is a third-party request and should not be used for a
public-sector production site without a data-protection review. Google Fonts is never required.

Quotes and prose use `--cui-font-serif` (Source Serif 4 in the original). If you want that exact
look, self-host Source Serif 4 the same way; otherwise Cambria/Georgia is the fallback.

## Component tokens

| Component | Token(s) | Effect |
| --- | --- | --- |
| Buttons | `--cui-btn-radius`, `--cui-btn-font-weight` | Shape and label weight |
| Cards | `--cui-card-bg`, `--cui-card-text`, `--cui-card-heading`, `--cui-card-accent` | Themed card surface and accent edge |
| Quote | `--cui-quote-accent` | Quote mark / border colour |
| Stat card | `--cui-stat-card-accent` | Highlight top edge |
| Dropdown | `--cui-dropdown-bg`, `--cui-dropdown-text`, `--cui-dropdown-hover-bg` | Menu surface |
| Floating field | `--cui-floating-height`, `--cui-floating-padding-*`, `--cui-floating-label-*`, `--cui-floating-font-size` | Dense/large floating fields |
| Section | `--cui-section-padding` | Vertical rhythm per section |
| Prose | `--cui-prose-max` | Measure of running text |
| Eyebrow | `--cui-eyebrow-color`, `--cui-eyebrow-letter-spacing` | Eyebrow style |

Example:

```html
<div class="cui-card cui-card--grid cui-card--themed" data-cui-theme="dark">
  …
</div>
```

```css
.campaign .cui-card--themed {
  --cui-card-bg: var(--cui-color-purple);
  --cui-card-text: #f4f1ff;
  --cui-card-heading: #ffffff;
  --cui-card-accent: var(--cui-color-yellow);
}
```

## Shape, elevation and motion

`--cui-radius-*`, `--cui-shadow-*` and `--cui-duration-*` are global. `--cui-ease` defaults to
`cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-expo). Reduced-motion users get near-instant transitions
globally; spinners slow down instead of stopping because their motion is the status message.

## Layering

Native `<dialog>` sits in the browser's top layer, above every `z-index`. The tokens remain for
dropdowns, sticky headers and toasts: `--cui-z-dropdown`, `--cui-z-sticky`, `--cui-z-offcanvas`,
`--cui-z-modal`, `--cui-z-popover`, `--cui-z-tooltip`, `--cui-z-toast`.
