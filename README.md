# Civic UI Components

[![npm](https://img.shields.io/npm/v/civic-ui-components)](https://www.npmjs.com/package/civic-ui-components)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Framework-agnostic components from [Civic UI](https://github.com/0brick/civic-ui): the same calm,
high-trust design language, but as **plain CSS, semantic HTML and a ~3.8 kB (gzip) vanilla-JS
behavior layer**. Use it with React, Svelte, Vue, Astro, Angular, server-rendered templates or
plain HTML — no runtime dependency, no build step required.

- **Zero runtime dependencies.** One CSS file and one small JS file (only needed for interactive
  widgets), with TypeScript declarations for the JS API.
- **Accessible by default.** Native controls, correct ARIA wiring, real keyboard patterns, visible
  focus, WCAG 2.2 AA contrast targets. Verified with axe-core in Chrome, in light and dark mode.
- **Debloated.** Only the reusable styled components are ported (27 documented patterns), split into
  layers and per-component files. No framework runtime, no bundled webfonts, no trackers, no
  third-party requests.
- **Themeable without edits.** Every color, radius, space and font is a CSS custom property.
  Dark mode (`data-cui-mode`) and dark bands (`data-cui-theme="dark"`) are built in.
- **Safe by default.** The JS only creates text nodes and attributes; it never injects HTML.

> This package is a port of [Civic UI](https://github.com/0brick/civic-ui) by Felix L. The original
> Vue 3 library remains the source of the design language and the full page-section catalogue.
> See [What is (and is not) in this port](#what-is-and-is-not-in-this-port) and the
> [migration guide](docs/migrating-from-vue.md).

## Install

```bash
npm install civic-ui-components
```

Then load the stylesheet once and, if you use interactive widgets, initialize the behaviors once:

```js
import 'civic-ui-components/style.css'
import { initCivicUI } from 'civic-ui-components'

initCivicUI()
```

That is all. Components are plain classes and attributes:

```html
<button class="cui-btn cui-btn--primary cui-btn--md" type="button">Antrag starten</button>
```

### Install straight from GitHub

No npm release needed: npm clones the repository and builds `dist/` during install through the
`prepare` script (Node 18+ required). The package name and imports are identical to the npm
install above.

```bash
npm install git+https://github.com/0brick/civic-ui-components.git
```

Pin a tag or commit for reproducible builds:

```bash
npm install git+https://github.com/0brick/civic-ui-components.git#v1.0.0
npm install git+https://github.com/0brick/civic-ui-components.git#<commit-sha>
```

The explicit `git+https` URL works without SSH keys. The `github:0brick/civic-ui-components`
shorthand is equivalent, but npm resolves it over SSH.

For prototypes you can also use a CDN (self-host for public-sector production, see
[GDPR](#privacy-and-gdpr)):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/civic-ui-components@1/dist/civic-ui.css" />
<script src="https://cdn.jsdelivr.net/npm/civic-ui-components@1/dist/civic-ui.global.js" defer></script>
```

## IBM Plex (optional)

IBM Plex Sans is already first in the default font stack, but no font files are bundled. If you want
it guaranteed instead of a system fallback, install the Fontsource packages and import the optional
font entry once:

```bash
npm install @fontsource-variable/ibm-plex-sans @fontsource/ibm-plex-mono
```

```js
import 'civic-ui-components/style.css'
import 'civic-ui-components/fonts.css' // optional font entry
```

`fonts.css` only contains `@import`s, so your bundler resolves it at build time. It loads the Latin
subset (~46 kB Sans, ~30 kB Mono for 400/600); the core CSS/JS stays font-free. Plain HTML and
self-hosting are covered in [docs/theming.md#fonts](docs/theming.md#fonts).

## Framework examples

The markup is standard HTML, so the only framework-specific part is `className`/`class` and calling
`initCivicUI()` once after mount.

### React

```jsx
import { useEffect } from 'react'
import 'civic-ui-components/style.css'
import { initCivicUI } from 'civic-ui-components'

export default function App() {
  useEffect(() => initCivicUI(), [])
  return (
    <button className="cui-btn cui-btn--primary cui-btn--md" type="button">
      Antrag starten
    </button>
  )
}
```

### Svelte

```svelte
<script>
  import { onMount } from 'svelte'
  import 'civic-ui-components/style.css'
  import { initCivicUI } from 'civic-ui-components'

  onMount(() => initCivicUI())
</script>

<button class="cui-btn cui-btn--primary cui-btn--md" type="button">Antrag starten</button>
```

### Vue 3

```vue
<script setup>
import { onMounted } from 'vue'
import 'civic-ui-components/style.css'
import { initCivicUI } from 'civic-ui-components'

onMounted(() => initCivicUI())
</script>

<template>
  <button class="cui-btn cui-btn--primary cui-btn--md" type="button">Antrag starten</button>
</template>
```

### Plain HTML

```html
<!doctype html>
<html lang="de">
  <head>
    <link rel="stylesheet" href="/civic-ui.css" />
    <script src="/civic-ui.global.js" defer></script>
  </head>
  <body>
    <button class="cui-btn cui-btn--primary cui-btn--md" type="button">Antrag starten</button>
  </body>
</html>
```

The classic build auto-initializes on `DOMContentLoaded`; the ESM/package entry exports an explicit
`initCivicUI()`. Dynamic content works without re-initialization because the behaviors use delegated
listeners. Call `initCivicUI(subtree)` only when new markup needs its initial ARIA state synced
(for example a newly rendered accordion).

## What you get

| Area | Building blocks | Docs |
| --- | --- | --- |
| Actions | Button, Button group, Close button | [actions](docs/components/actions.md) |
| Feedback | Alert, Badge, Progress bar, Spinner, Status dot, Toast | [feedback](docs/components/feedback.md) |
| Content | Avatar, Card, Description list, Empty state, List group, Placeholder, Quote, Stat card, Table, Timeline | [content](docs/components/content.md) |
| Forms | Field, Text input, Textarea, Floating label, Select, Checkbox, Radio group, Switch, Search field | [forms](docs/components/forms.md) |
| Navigation | Breadcrumb, Pagination, Tabs, Accordion, Dropdown | [navigation](docs/components/navigation.md) |
| Overlays | Modal (`<dialog>`), Tooltip | [overlays](docs/components/overlays.md) |
| Layout | Container, Section, Grid, Stack, Cluster, Prose, Eyebrow, Lead | [utilities](docs/getting-started.md#utilities) |

Every component page lists the exact markup, modifiers, keyboard behavior and ARIA contract.
The [plain-HTML demo](examples/kitchen-sink.html) shows all of them on one page.

## JavaScript API

Only interactive widgets need JavaScript. Native controls (buttons, inputs, select, checkbox, radio,
switch) work without it; the JS adds no visual styling.

```js
import { initCivicUI, openModal, closeModal, toast, setColorMode, getColorMode, toggleColorMode } from 'civic-ui-components'
```

| Export | Purpose |
| --- | --- |
| `initCivicUI(root?)` | Syncs initial ARIA state, installs delegated listeners once, creates the toast live regions. |
| `openModal(idOrElement)` | Opens a `<dialog class="cui-modal">` with `showModal()` (top layer, inert background, Escape, focus return). |
| `closeModal(idOrElement)` | Closes an open dialog. |
| `toast(message, options?)` | Renders a toast into the existing polite/assertive live region. `variant`: `info`, `success`, `warning`, `danger`; `duration: 0` keeps it open. |
| `setColorMode('light' \| 'dark' \| 'auto')` | Sets `data-cui-mode` on `<html>`. |
| `getColorMode()` | Returns the current mode. |
| `toggleColorMode()` | Switches between light and dark; updates `[data-cui-color-mode-toggle]` buttons. |

Declarative hooks used by the delegated layer:

| Attribute | Element | Behavior |
| --- | --- | --- |
| `data-cui-accordion` | wrapper | Enables one-open-at-a-time; add `data-cui-accordion-multiple` to allow several. |
| `data-cui-accordion-trigger` / `data-cui-accordion-panel` | button / panel | Toggles `aria-expanded`, panel class, `inert` and `aria-hidden`. |
| `data-cui-tabs` | wrapper | Enables click and arrow/Home/End handling for its `role="tablist"`. |
| `data-cui-dropdown` | wrapper | Enables trigger/menu toggling, outside click and Escape. |
| `data-cui-modal-open="dialog-id"` | button/link | Opens the dialog. |
| `data-cui-modal-close` | button | Closes the surrounding dialog. Add `data-cui-modal-static` to the dialog to forbid backdrop closing. |
| `data-cui-tooltip` | wrapper | Enables Escape dismissal of the CSS-driven tooltip. |
| `data-cui-color-mode-toggle` | button | Toggles light/dark and maintains `aria-pressed`. |

Toast example:

```js
toast({ title: 'Gespeichert', message: 'Ihre Angaben wurden übernommen.', variant: 'success' })
```

Toasts are inserted into live regions that already exist in the DOM, so screen readers announce them.
Warning/danger go to the assertive region, everything else to the polite one. Hovering or focusing a
toast pauses its timer.

## CSS structure

```
dist/civic-ui.css            everything, one file (~16.7 kB gzip, unminified source)
dist/tokens.css              design tokens only
dist/base.css                reset, typography, focus, field scaffolding
dist/utilities.css           container/section/grid/stack/prose utilities
dist/fonts.css               optional IBM Plex @imports (Fontsource)
dist/components/*.css        one file per component, e.g. components/button.css
```

Pick the whole file or import only the layers you need (tokens and base are always required):

```js
import 'civic-ui-components/tokens.css'
import 'civic-ui-components/base.css'
import 'civic-ui-components/components/button.css'
import 'civic-ui-components/components/forms.css'
```

The per-component files live in `dist/components/` and are also available from source in `src/`.

## Theming

Override tokens, not component rules. Most projects only need a handful:

```css
:root {
  --cui-color-teal: #005f66;
  --cui-color-yellow: #ffe14d;
  --cui-primary: #123b5d;
  --cui-btn-radius: 999px;
  --cui-font-sans: 'Your Font', system-ui, sans-serif;
  --cui-container-max: 1120px;
}
```

Dark mode is opt-in per page:

```js
setColorMode('dark')   // data-cui-mode="dark"
setColorMode('auto')   // follows prefers-color-scheme
setColorMode('light')  // removes the attribute
```

A dark band inside a light page uses `data-cui-theme="dark"` (or `.cui-section--dark`) on the
container. Full token reference and font self-hosting: [docs/theming.md](docs/theming.md).

## Accessibility

The port keeps the original component contracts:

- Real `<button>`, `<a>`, `<input>`, `<select>`, `<textarea>` elements. No ARIA reimplementation of
  native behavior.
- Labels, hints and errors are connected with `for`/`id`, `aria-describedby`, `aria-invalid` and
  `aria-errormessage`.
- Tabs and accordions follow the WAI-ARIA patterns, including roving tabindex and arrow keys.
- Modals use native `<dialog>`: top layer, inert background, Escape, focus containment and focus
  restoration come from the platform.
- Visible `:focus-visible` ring everywhere; control outlines meet 3:1; status is never conveyed by
  color alone (icons, shapes and visually hidden text).
- `prefers-reduced-motion` and Windows forced-colors are handled.

Automated check (axe-core + system Chrome, light, dark, open dialog, 320 px reflow):

```bash
npm run test:a11y
```

This is a conformance target checked by automation, **not a certification**. See
[docs/accessibility.md](docs/accessibility.md) for the per-component keyboard/ARIA contract, manual
test steps and known limitations.

## Privacy and GDPR

- No third-party requests, fonts, images, cookies or analytics in the package.
- No bundled webfonts: the default stack names IBM Plex first and falls back to system fonts. For
  the exact original look use the optional Fontsource entry (`civic-ui-components/fonts.css`) or
  self-host the files ([instructions](docs/theming.md#fonts)).
- No HTML injection: the JS API creates text nodes and attributes only. Server-supplied URLs are
  your responsibility — validate/allowlist them before rendering.
- Self-host the CSS/JS for production. The CDN link above is for prototypes only.

## What is (and is not) in this port

**Ported:** the reusable styled components (buttons, feedback, content, forms, navigation, overlays),
design tokens, base layer, layout utilities, dark mode and the accessibility behavior for the
interactive widgets.

**Not ported (intentionally, to keep it debloated):**

- Vue-specific API, composables, i18n catalogs, router integration, sanitizer hooks and the palette
  generator (the token overrides remain).
- Page sections (`HeroSection`, `SiteFooter`, `AppointmentSection`, …) and app shells
  (`AppShell`, `Sidebar`, `Navbar`).
- Heavier widgets: `Carousel`, `DataTable` sorting/filtering, `ConsentEmbed`, `CookieConsent`,
  `FileUpload`, `TagInput`, `Lightbox`, `ScrollspyNav`, `NotificationCenter`, `ColorModeToggle`
  component, `BackToTop`.
- Bundled font files (OFL fonts from the original project are not shipped).

These are deliberately left to the host app or the original Vue library. Missing a component? Open
an issue with the markup you need; the CSS layer is designed to accept additions.

## Browser support

Evergreen browsers: Chrome/Edge 111+, Firefox 121+, Safari 16.2+. The CSS uses `<dialog>`, `:has()`,
`color-mix()`, `inert` and `dvh`; the JS uses native `<dialog>` and modern DOM APIs. The icon-only
button width has a fallback for browsers without the `lh` unit. No IE, no legacy Edge.

## Development

```bash
git clone https://github.com/0brick/civic-ui-components.git
cd civic-ui-components
npm install
npm run build      # dist/civic-ui.css, dist/civic-ui.js, dist/civic-ui.global.js
npm run test:a11y  # axe in Chrome: light, dark, dialog, 320px
```

Source layout:

```
src/styles/      tokens, base, utilities
src/components/  one CSS file per component
src/js/          behavior layer (ESM; the build also emits a classic build)
examples/        plain-HTML kitchen sink
docs/            component reference, theming, accessibility, publishing
scripts/         build + axe check
```

## Publishing

The package is ready for npm. Step-by-step instructions for GitHub, npm, 2FA, provenance and
releases are in [PUBLISHING.md](PUBLISHING.md). Short version:

```bash
npm pack --dry-run   # inspect the tarball
npm publish --access public
```

## License

[MIT](LICENSE). Civic UI and this port are by Felix L. The design language, component names and
original implementation are from [civic-ui](https://github.com/0brick/civic-ui).
