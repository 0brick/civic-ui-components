# Navigation

## Breadcrumb

```html
<nav class="cui-breadcrumb" aria-label="Brotkrumen">
  <ol>
    <li><a href="/">Startseite</a><span class="cui-breadcrumb__sep" aria-hidden="true">/</span></li>
    <li><a href="/service">Service</a><span class="cui-breadcrumb__sep" aria-hidden="true">/</span></li>
    <li><span aria-current="page">Wohnsitz anmelden</span></li>
  </ol>
</nav>
```

The last item is plain text with `aria-current="page"`. Separators are `aria-hidden` spans, not CSS
generated content (some screen readers read generated text). Give each breadcrumb landmark a unique
`aria-label` if you have more than one.

## Pagination

Prefer real links so pages work without JavaScript:

```html
<nav class="cui-pagination" aria-label="Seiten">
  <a class="cui-pagination__nav" href="?page=1" aria-label="Vorherige Seite" aria-disabled="true" tabindex="-1">‹</a>
  <ul>
    <li><a class="cui-pagination__item" href="?page=1" aria-current="page" aria-label="Seite 1">1</a></li>
    <li><a class="cui-pagination__item" href="?page=2" aria-label="Seite 2">2</a></li>
    <li><span class="cui-pagination__ellipsis" aria-hidden="true">…</span></li>
    <li><a class="cui-pagination__item" href="?page=8" aria-label="Seite 8">8</a></li>
  </ul>
  <a class="cui-pagination__nav" href="?page=2" aria-label="Nächste Seite">›</a>
</nav>
```

For client-side filtering, use `<button type="button" class="cui-pagination__item">` inside the list
and dispatch state changes yourself. The current page is `aria-current="page"`; the visual active
class is applied automatically by that attribute. The list scrolls horizontally on narrow screens.

## Tabs

```html
<div class="cui-tabs" data-cui-tabs>
  <div class="cui-tabs__list" role="tablist" aria-label="Leistungen">
    <button class="cui-tabs__tab" id="tab-1" type="button" role="tab"
            aria-selected="true" aria-controls="panel-1" tabindex="0">Antrag</button>
    <button class="cui-tabs__tab" id="tab-2" type="button" role="tab"
            aria-selected="false" aria-controls="panel-2" tabindex="-1">Nachweise</button>
  </div>
  <div class="cui-tabs__panel" id="panel-1" role="tabpanel" aria-labelledby="tab-1" tabindex="0">
    <p>…</p>
  </div>
  <div class="cui-tabs__panel" id="panel-2" role="tabpanel" aria-labelledby="tab-2" tabindex="0" hidden>
    <p>…</p>
  </div>
</div>
```

Requirements:

- `data-cui-tabs` on the wrapper and `role="tablist"` on the list.
- Each tab: unique `id`, `aria-controls`, `aria-selected`, roving `tabindex` (`0` on the selected
  tab, `-1` on the rest).
- Each panel: unique `id`, `role="tabpanel"`, `aria-labelledby`, `hidden` when inactive. Add
  `tabindex="0"` only when the panel has no focusable content (otherwise it creates an extra stop).
- Initial state must be in the markup; `initCivicUI()` re-syncs it too.

Behavior (included): click selects; `ArrowRight/Down`, `ArrowLeft/Up`, `Home`, `End` move focus and
selection together (automatic activation). Disabled tabs are skipped.

Look: default underline tabs; add `cui-tabs__list--pills` for pills and `--fill` for equal widths.

## Accordion

```html
<div class="cui-accordion" data-cui-accordion>
  <div class="cui-accordion-item">
    <h3 class="cui-accordion-item__heading">
      <button class="cui-accordion-item__trigger" id="acc-1" type="button"
              aria-expanded="true" aria-controls="acc-panel-1" data-cui-accordion-trigger>
        Welche Unterlagen brauche ich?
        <span class="cui-accordion-item__icon" aria-hidden="true"></span>
      </button>
    </h3>
    <div class="cui-accordion-item__panel cui-accordion-item__panel--open" id="acc-panel-1"
         role="region" aria-labelledby="acc-1" data-cui-accordion-panel>
      <div class="cui-accordion-item__panel-inner"><p>…</p></div>
    </div>
  </div>
</div>
```

Closed items: `aria-expanded="false"`, no `--open` class, `aria-hidden="true"` and `inert` on the
panel. The JS toggles all four together. `data-cui-accordion-multiple` allows several open panels;
without it, opening one closes the others.

Use a real heading (`h2`–`h6`) that matches the page outline, with the button inside it. The icon
spans are decorative; the plus/minus rotation is CSS driven by `aria-expanded`.

## Dropdown

A disclosure, not an ARIA menu. The panel may contain links, buttons and arbitrary content.

```html
<div class="cui-dropdown" data-cui-dropdown>
  <button class="cui-dropdown__trigger" type="button" aria-expanded="false"
          aria-controls="menu-1" data-cui-dropdown-trigger>
    Aktionen
    <svg class="cui-dropdown__chevron" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"
            stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
  <div class="cui-dropdown__menu cui-dropdown__menu--start" id="menu-1" hidden>
    <a href="/uebersicht">Übersicht</a>
    <a href="/antraege" aria-current="page">Anträge</a>
    <button type="button">Abmelden</button>
  </div>
</div>
```

Behavior (included):

- Click/Enter/Space on the trigger toggles `hidden` and `aria-expanded`.
- `Escape` closes and returns focus to the trigger.
- Clicking outside closes; choosing an item closes.
- `Tab` moves through the items; there is intentionally no `role="menu"`/roving-tabindex model,
  because the panel holds ordinary navigation/actions.

Alignment: `cui-dropdown__menu--start` (left) or `--end` (right). The menu is positioned below the
trigger; if your layout can place the trigger near the viewport edge, add your own clamping or keep
the menu narrow. `cui-dropdown__group-label` renders a non-interactive group heading.

Use `.cui-dropdown__trigger--plain` for a borderless nav-style trigger. The menu surface follows
`--cui-surface-raised`; override `--cui-dropdown-bg`, `--cui-dropdown-text` and
`--cui-dropdown-hover-bg` for a custom skin.
