# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] — 2026-12-07

### Added

- Framework-agnostic port of the Civic UI design system: design tokens, base layer and layout
  utilities as plain CSS.
- 27 component patterns: buttons, button group, close button, alert, badge, progress, spinner,
  status dot, toast, avatar, placeholder, card, quote, description list, list group, empty state,
  stat card, timeline, table, forms (field, text input, textarea, floating label, select, checkbox,
  radio group, switch, search), breadcrumb, pagination, tabs, accordion, dropdown, modal and
  tooltip.
- Native `<dialog>`-based modal with top layer, Escape, focus containment/restoration.
- Small behavior layer (delegated listeners, no dependencies) for accordion, tabs, dropdown, modal,
  tooltip dismissal, toasts and color mode.
- Light/dark themes, dark bands, `prefers-reduced-motion` and forced-colors support.
- Plain-HTML kitchen-sink demo and an axe-core accessibility check (light, dark, open dialog,
  320 px reflow).
- Documentation: component reference, theming, accessibility and publishing guide.
- Installable directly from Git: `npm install git+https://github.com/0brick/civic-ui-components.git`
  builds `dist/` through the `prepare` script. No CI workflow is included.
- Optional IBM Plex entry (`civic-ui-components/fonts.css`) backed by Fontsource: the core package
  stays font-free, while `--cui-font-sans` also accepts Fontsource's `IBM Plex Sans Variable` family.

### Not included

- Vue-specific API (composables, i18n, router integration), page sections, app shells and the
  heavier widgets listed in the README. Those remain in
  [civic-ui](https://github.com/0brick/civic-ui).
