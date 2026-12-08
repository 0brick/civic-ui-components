# Contributing

Thanks for improving Civic UI Components. This package is a framework-agnostic port of
[Civic UI](https://github.com/0brick/civic-ui); keep changes aligned with its design language and
accessibility contracts.

## Setup

```bash
git clone https://github.com/0brick/civic-ui-components.git
cd civic-ui-components
npm ci
npm run build
npm run test:a11y
```

The accessibility test needs Chrome. It defaults to `/usr/bin/google-chrome`; set
`CHROME_PATH=/path/to/chrome` if yours lives elsewhere.

## Project layout

```
src/styles/tokens.css        design tokens (public theming API)
src/styles/base.css          reset, typography, focus, shared field scaffolding
src/styles/utilities.css     container/section/grid/prose utilities
src/components/*.css         one file per component (grouped where tiny)
src/js/civic-ui.js           behavior layer; plain function declarations + one export block
scripts/build.mjs            dependency-free CSS/JS build
scripts/a11y-check.mjs       axe in Chrome (light, dark, dialog, 320px)
examples/kitchen-sink.html   every pattern on one page
docs/                        component reference and guides
```

## Conventions

- **No runtime dependencies.** Do not add a package that ships to consumers. Dev tooling is fine if
  it stays in `devDependencies`.
- **Use native elements.** Prefer `<button>`, `<a>`, `<input>`, `<select>`, `<table>` and `<dialog>`.
  Add ARIA only where the platform has no native equivalent.
- **Tokens, not hard-coded colors.** Component CSS reads custom properties from `tokens.css`. New
  visual values should become tokens with a clear semantic name.
- **Class names:** `cui-block`, `cui-block__element`, `cui-block--modifier`. State lives in ARIA and
  native attributes, not extra classes, wherever possible.
- **Accessibility is part of the change.** Every interactive pattern needs keyboard support, a
  visible focus state, an accessible name and a docs entry describing the ARIA contract.
- **Comments explain why**, not what. Short, specific, no duplicated commentary.

## Adding a component

1. Add `src/components/<name>.css`.
2. Add the file to the `COMPONENTS` array in `scripts/build.mjs`.
3. Add the markup to `examples/kitchen-sink.html` (the axe test runs against it).
4. Add a section to the matching docs file and the table in `docs/components/index.md`.
5. Run `npm run check`.

If the component needs JavaScript:

- Add it to `src/js/civic-ui.js` as a plain function, and export it in the single `export { … }` block
  at the end (the build turns that into the classic-script build).
- Use delegated listeners and data attributes so server-rendered/dynamically inserted markup works.
- Keep state in ARIA/native attributes; the CSS must work without a `--active` class unless the
  class is purely visual (e.g. the accordion panel’s open state for its grid transition).
- Add the behavior to the keyboard table in `docs/accessibility.md`.

## Checks before a PR

```bash
npm run build
npm run test:a11y
npm pack --dry-run
```

- The axe run must report zero violations in light mode, dark mode and with the dialog open.
- The 320 px reflow check must pass.
- Manually tab through the new pattern once; automated tests do not cover focus order or screen
  reader announcements.

## Commit style

Short, imperative subject lines, for example:

```
feat: add switch component
fix: keep focus ring visible in forced colors
docs: document dialog focus return
```

One logical change per commit/PR. Update `CHANGELOG.md` for user-visible changes.
