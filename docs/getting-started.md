# Getting started

This guide covers consuming `civic-ui-components` in your own project. For the component markup,
open [docs/components/index.md](components/index.md); for the demo, open
[examples/kitchen-sink.html](../examples/kitchen-sink.html).

## 1. Install

```bash
npm install civic-ui-components
```

The package has **no runtime dependencies**. It ships:

| Path | What it is |
| --- | --- |
| `dist/civic-ui.css` | All tokens, base styles, utilities and components |
| `dist/tokens.css` | Design tokens only |
| `dist/base.css` | Reset, typography, focus and shared field scaffolding |
| `dist/utilities.css` | Container, section, grid, stack, cluster, prose |
| `dist/fonts.css` | Optional IBM Plex `@import`s (Fontsource; bundlers only) |
| `dist/components/*.css` | One stylesheet per component |
| `dist/civic-ui.js` | ESM behavior layer |
| `dist/civic-ui.global.js` | Classic-script build (auto-initializes) |
| `dist/civic-ui.d.ts` | TypeScript declarations for the ESM API |

## 2. Load the CSS

With a bundler:

```js
import 'civic-ui-components/style.css'
```

Or link the file directly:

```html
<link rel="stylesheet" href="/assets/civic-ui.css" />
```

### IBM Plex fonts (optional)

No font files are shipped. The default stack already lists IBM Plex first; to make it render without
a local installation, install Fontsource and import the optional entry after the stylesheet:

```bash
npm install @fontsource-variable/ibm-plex-sans @fontsource/ibm-plex-mono
```

```js
import 'civic-ui-components/style.css'
import 'civic-ui-components/fonts.css'
```

`fonts.css` contains package `@import`s and is therefore resolved by bundlers. For plain HTML,
self-host the woff2 files or use the CDN variant described in
[docs/theming.md](theming.md#fonts). The core CSS/JS does not grow; only the Latin subsets the page
uses are downloaded.

### Import only what you need

`base.css` and `tokens.css` are required by every component. After those, import the component files
you actually use:

```js
import 'civic-ui-components/tokens.css'
import 'civic-ui-components/base.css'
import 'civic-ui-components/components/button.css'
import 'civic-ui-components/components/forms.css'
import 'civic-ui-components/components/feedback.css'
```

The shipping component files are:

```
button.css        feedback.css      avatar.css        placeholder.css
card.css          quote.css         description-list.css
list-group.css    empty-state.css   stat-card.css     timeline.css
table.css         forms.css         breadcrumb.css    pagination.css
tabs.css          accordion.css     dropdown.css      modal.css
tooltip.css
```

`feedback.css` contains badge, alert, progress, spinner, status dot and toast. Grouped files keep the
package small; the individual class blocks are independent.

### Global base layer

`base.css` is a full page baseline, not scoped component CSS: it sets `box-sizing`, a body font,
heading sizes, link colors and `html { font-size: 62.5% }` (so `1rem` is 10px and the token scale
reads in px-like units). That is what makes the components resize consistently. If you already have a
global reset/typography system, either import `base.css` first and let your own rules override it, or
copy the small pieces you need (`.cui-field*`, `.cui-visually-hidden`, focus styles) and skip the
rest. Do not change the root font size without adjusting the `--cui-fz-*` and `--cui-space-*` scale.

## 3. Initialize the behaviors

Only the interactive widgets need JavaScript. If you use tabs, the accordion, dropdown, modal,
tooltip, toast or the color-mode toggle, call `initCivicUI()` once after the DOM is available:

```js
import { initCivicUI } from 'civic-ui-components'

initCivicUI()
```

The classic script build does this for you:

```html
<script src="/assets/civic-ui.global.js" defer></script>
```

`initCivicUI()` installs delegated listeners once, creates the toast live regions and syncs the
initial ARIA state of accordions/tabs it finds. Because listeners are delegated, markup rendered
later works automatically. If a new subtree's initial state needs syncing (for example an accordion
whose first item should start open), call `initCivicUI(subtree)` after inserting it.

### Server-side rendering

The module is safe to import on the server: it does not touch `document` at import time. Call
`initCivicUI()` only in the browser (React `useEffect`, Svelte `onMount`, Vue `onMounted`, an Astro
`<script>`).

## 4. Use the markup

Classes are `cui-` prefixed and use BEM-like names (`cui-card`, `cui-card__title`,
`cui-card--grid`). Copy the pattern from the component docs. Example:

```html
<div class="cui-field">
  <label class="cui-field__label" for="email">E-Mail-Adresse</label>
  <input
    class="cui-field__control"
    id="email"
    name="email"
    type="email"
    autocomplete="email"
    aria-describedby="email-hint"
  />
  <p class="cui-field__hint" id="email-hint">Wir nutzen sie nur für Rückfragen.</p>
</div>
```

Use the native element whenever one exists: `<button>` for actions, `<a href>` for navigation,
`<input type="checkbox">` for choices, `<table>` for tabular data. The components add styling and
ARIA where native semantics are not enough.

## 5. Framework notes

### React

```jsx
import { useEffect } from 'react'
import 'civic-ui-components/style.css'
import { initCivicUI, toast } from 'civic-ui-components'

export default function App() {
  useEffect(() => {
    initCivicUI()
  }, [])

  return (
    <>
      <button className="cui-btn cui-btn--primary cui-btn--md" type="button" onClick={() => toast('Gespeichert')}>
        Speichern
      </button>
      <button className="cui-btn cui-btn--ghost cui-btn--md" type="button" data-cui-modal-open="help">
        Hilfe
      </button>
      <dialog className="cui-modal cui-modal--md" id="help" aria-labelledby="help-title">
        <div className="cui-modal__header">
          <h2 className="cui-modal__title" id="help-title">Hilfe</h2>
          <button className="cui-close" type="button" data-cui-modal-close aria-label="Schließen">×</button>
        </div>
        <div className="cui-modal__body"><p>Text</p></div>
      </dialog>
    </>
  )
}
```

Use `className`, `htmlFor`, `tabIndex` and `aria-*` props as usual. Toggle the `hidden` attribute
with React state for tabs/dropdowns, or let the data attributes and `initCivicUI` handle state.

### Svelte

```svelte
<script>
  import { onMount } from 'svelte'
  import 'civic-ui-components/style.css'
  import { initCivicUI } from 'civic-ui-components'

  onMount(() => initCivicUI())
</script>

<button class="cui-btn cui-btn--primary cui-btn--md" type="button">Speichern</button>
```

Svelte uses the normal `class` attribute. For dialogs, prefer the data-attribute trigger or bind a
`<dialog>` element and call `showModal()` yourself; do not open it with only the `open` attribute.

### Vue 3

```vue
<script setup>
import { onMounted } from 'vue'
import 'civic-ui-components/style.css'
import { initCivicUI } from 'civic-ui-components'
onMounted(() => initCivicUI())
</script>
```

Use `:aria-expanded="String(open)"` and `:hidden="!open"` when you manage state in Vue. The data
attributes also work unchanged.

### Astro

```astro
---
import 'civic-ui-components/style.css'
---
<button class="cui-btn cui-btn--primary cui-btn--md" type="button">Speichern</button>
<script>
  import { initCivicUI } from 'civic-ui-components'
  initCivicUI()
</script>
```

## Utilities

Deliberately small; compose pages instead of adding new CSS for every section.

| Class | Purpose |
| --- | --- |
| `.cui-container` | Max-width 1248 px, centered, responsive gutter |
| `.cui-container--narrow` | 860 px measure |
| `.cui-section` | Vertical section padding (`--cui-section-padding`) |
| `.cui-section--subtle` / `--paper` / `--dark` | Background bands |
| `.cui-grid` + `--2/--3/--4/--aside/--aside-start` | Responsive grid, caps columns at item count |
| `.cui-stack` | Vertical flex with gap |
| `.cui-cluster` | Wrapping horizontal flex |
| `.cui-prose` | Readable 68ch column and CMS-content rhythm |
| `.cui-eyebrow`, `.cui-label`, `.cui-lead` | Typographic helpers |
| `.cui-visually-hidden` | Screen-reader-only text |
| `.cui-skip-link` | Focus-visible “skip to content” link |

## Content security policy

The library itself contains no inline scripts. Two things are relevant for a strict CSP:

- Progress bars set their width with a `style` attribute. Either allow inline styles
  (`style-src 'unsafe-inline'`) or set `element.style.width` from your own script, which is not
  blocked by `style-src`.
- The classic-script build is a normal external script; serve it from your own origin. Do not use
  the CDN in production if your CSP is `script-src 'self'`.

## Next steps

- [Component reference](components/index.md)
- [Theming and fonts](theming.md)
- [Accessibility contract](accessibility.md)
- [Publishing](../PUBLISHING.md)
