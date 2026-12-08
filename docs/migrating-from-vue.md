# Migrating from Vue `civic-ui`

The port keeps the design tokens, the `cui-*` class naming and the visual structure. What changes is
the delivery: **no Vue components, props or slots** — you write the HTML that the Vue component used
to render, and add big-picture state with your framework.

## Component map

| Vue component | Framework-agnostic pattern | Notes |
| --- | --- | --- |
| `<AppButton>` | `<button class="cui-btn cui-btn--primary cui-btn--md">` | `href` → `<a class="cui-btn …">`; `block` → `cui-btn--block`; `iconOnly` → `cui-btn--icon-only`; `size` → `--sm/--md/--lg`; `variant` → `--primary/--accent/--quaternary/--outline/--ghost/--link/--danger` |
| `<ButtonGroup>` | `<div class="cui-btn-group" role="group" aria-label>` | `vertical` → `cui-btn-group--vertical` |
| `<CloseButton>` | `<button class="cui-close" aria-label>` | `dark` → `cui-close--dark` |
| `<Alert>` | `<div class="cui-alert cui-alert--info" role="status">` | Add `role="alert"` for warning/danger; variant prefix text is your translation |
| `<Badge>` | `<span class="cui-badge cui-badge--success">` | `pill` → `cui-badge--pill` |
| `<ProgressBar>` | `.cui-progress` + `aria-valuenow` + width style | Update the value yourself |
| `<Spinner>` | `<span class="cui-spinner" role="status">` | Hidden label text |
| `<StatusDot>` | `.cui-status-dot` + dot/label spans | `pulse` → `cui-status-dot__dot--pulse` |
| `<Toast>` / `<ToastContainer>` | `toast()` API | Handles the live regions and timers |
| `<Avatar>` | `.cui-avatar` + image/initials | `decorative` → `alt=""` / no hidden name |
| `<Card>` | `.cui-card` + `--grid` / `--row` / `--person` | `href` → wrap in `<a>`; no nested links |
| `<Quote>` | `.cui-quote` + `--mark/--border/--card` | `appearance`, `size`, `align` map to classes |
| `<DescriptionList>` | `.cui-description-list` + `--inline/--stacked` | Copy button is your logic |
| `<ListGroup>` | `.cui-list-group` | Active → `--item--active` + `aria-current` |
| `<EmptyState>` | `.cui-empty-state` + `--panel/--page` | `action` → a button/link |
| `<StatCard>` | `.cui-stat-card` (+ `--highlight`) | Trend/progress markup is explicit |
| `<Timeline>` | `.cui-timeline` | `<ol>` + markers |
| `<TextInput>` | `.cui-field` + `.cui-field__control` | `floating` → `.cui-floating` |
| `<Select>` | `.cui-select` wrapper + native `<select>` | The chevron span is decorative |
| `<Checkbox>` | `.cui-check` | Native checkbox inside the label |
| `<Radio>` / `<RadioGroup>` | `.cui-radio` / `.cui-radio-group` | `<fieldset>` + `<legend>` |
| `<Switch>` | `.cui-switch` | `<input type="checkbox" role="switch">` |
| `<SearchField>` | `.cui-search-field` | `role="search"` form |
| `<Breadcrumb>` | `.cui-breadcrumb` | Last item `aria-current="page"` |
| `<Pagination>` | `.cui-pagination` | Real links preferred |
| `<Tabs>` | `.cui-tabs` + `data-cui-tabs` | Markup carries `role`/`aria-selected` |
| `<Accordion>` / `<AccordionItem>` | `.cui-accordion` + `data-cui-accordion` | `<button aria-expanded>` in a heading |
| `<Dropdown>` | `.cui-dropdown` + `data-cui-dropdown` | Disclosure, not `role="menu"` |
| `<Modal>` | `<dialog class="cui-modal">` + `data-cui-modal-open` | Native dialog/`showModal()` |
| `<Tooltip>` | `.cui-tooltip-wrap` + `data-cui-tooltip` | `aria-describedby` on the trigger |
| Sections (`HeroSection`, `SiteFooter`, …) | *not ported* | Compose with utilities or keep the Vue library |
| `AppShell`, `Sidebar`, `Navbar` | *not ported* | Same |

## Props that become markup

Vue decided behavior through props. Here the same decisions are classes or attributes:

| Vue prop | Framework-agnostic equivalent |
| --- | --- |
| `variant`, `size`, `appearance`, `layout` | modifier classes |
| `modelValue` / `v-model` | your framework state + `checked`/`value`/`aria-selected` |
| `disabled` | native `disabled` (or `aria-disabled` on links) |
| `newTab` | `target="_blank" rel="noopener noreferrer"` + a visually hidden hint |
| `required` | `required` + `aria-required="true"` + visible marker |
| `hint` / `error` | hint/error elements with ids + `aria-describedby` |
| `dismissible` | your own close handler (the close button markup is provided) |
| `live` | choose `role="status"` or `role="alert"` yourself |
| `headingLevel` | use the correct `h2`–`h6` in the markup |
| `newTab` / router `to` | your router's link component with the same classes |
| `#slot` content | ordinary child elements |

## What still works unchanged

- **CSS custom properties**: the token names are the same (`--cui-color-navy`, `--cui-primary`, …),
  so an existing `tokens.css` override/theme mostly carries over.
- **Class names**: `cui-btn`, `cui-field`, `cui-card`, … are unchanged; if you had custom CSS
  targeting those, it still applies.
- **Design intent and a11y contracts**: focus rings, contrast, keyboard patterns and ARIA wiring are
  the same, now implemented by native elements where possible.

## What you must add yourself

- **Text and translations.** The Vue i18n catalog (German/English UI strings) is not shipped. Every
  visible label, close-button name, toast message, error and visually hidden status word is your
  content.
- **Router links.** Use `next/link`, `NuxtLink`, SvelteKit’s `<a>` handling or React Router’s `Link`
  with the same `cui-btn` classes. No router dependency is bundled.
- **URL and HTML sanitization.** The original `configureSecurity()` hook is not part of the port.
  Validate `href`/`src` values and sanitize user HTML before rendering.
- **Sections and app shells.** Compose pages from the content components + utilities, or keep the Vue
  library for those pieces.
- **Framework state.** `v-model` becomes `useState`, Svelte bindings or Vue refs; the data attributes
  in this port only manage open/closed UI state, not your data.

## A small before/after

Vue:

```vue
<AppButton variant="accent" href="/antrag">Antrag starten</AppButton>
<Alert variant="warning" title="Unvollständig">Bitte reichen Sie die Bescheinigung nach.</Alert>
```

Framework-agnostic:

```html
<a class="cui-btn cui-btn--accent cui-btn--md" href="/antrag">Antrag starten</a>

<div class="cui-alert cui-alert--warning" role="alert">
  <span class="cui-alert__icon" aria-hidden="true">…</span>
  <div class="cui-alert__body">
    <p class="cui-alert__title"><span class="cui-visually-hidden">Warnung: </span>Unvollständig</p>
    <div class="cui-alert__text"><p>Bitte reichen Sie die Bescheinigung nach.</p></div>
  </div>
</div>
```

The visual result is the same; the markup and state handling now belong to the host app.
