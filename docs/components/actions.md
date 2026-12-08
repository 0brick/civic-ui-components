# Actions

## Button

A real `<button>` for actions, or an `<a>` for navigation. One class set covers both.

```html
<button class="cui-btn cui-btn--primary cui-btn--md" type="button">Antrag starten</button>

<a class="cui-btn cui-btn--accent cui-btn--md" href="/antrag">Zum Antrag</a>
```

### Variants

| Class | Look |
| --- | --- |
| `cui-btn--primary` | Filled primary (navy) — main action |
| `cui-btn--accent` | Filled accent (yellow) — primary call to action |
| `cui-btn--quaternary` | Filled violet — secondary emphasis |
| `cui-btn--outline` | Transparent with primary border and text |
| `cui-btn--ghost` | Transparent with a neutral border |
| `cui-btn--link` | Text-only link look |
| `cui-btn--danger` | Destructive action |

```html
<button class="cui-btn cui-btn--outline cui-btn--md" type="button">Outline</button>
<button class="cui-btn cui-btn--ghost cui-btn--md" type="button">Ghost</button>
<button class="cui-btn cui-btn--link cui-btn--md" type="button">Mehr erfahren</button>
<button class="cui-btn cui-btn--danger cui-btn--md" type="button">Löschen</button>
```

On a dark band (`[data-cui-theme="dark"]` or `.cui-section--dark`) outline, ghost and link buttons
automatically switch to light ink.

### Sizes, block and icons

```html
<button class="cui-btn cui-btn--primary cui-btn--sm" type="button">Klein</button>
<button class="cui-btn cui-btn--primary cui-btn--md" type="button">Mittel</button>
<button class="cui-btn cui-btn--primary cui-btn--lg" type="button">Groß</button>
<button class="cui-btn cui-btn--primary cui-btn--md cui-btn--block" type="button">Volle Breite</button>
```

Icons are sized in `em`, so they scale with the button:

```html
<button class="cui-btn cui-btn--primary cui-btn--md" type="button">
  <svg class="cui-btn__icon" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
    <path d="M4 10h12m0 0l-5-5m5 5l-5 5" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <span class="cui-btn__label">Weiter</span>
</button>
```

Icon-only buttons need a name:

```html
<button class="cui-btn cui-btn--primary cui-btn--icon-only cui-btn--md" type="button" aria-label="Einstellungen öffnen">
  <svg class="cui-btn__icon" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">…</svg>
</button>
```

### Busy state

```html
<button class="cui-btn cui-btn--primary cui-btn--md" type="button" aria-busy="true">
  <span class="cui-btn__spinner" data-cui-motion="essential" aria-hidden="true"></span>
  <span class="cui-btn__label">Wird gesendet …</span>
</button>
```

Change the label to a progress message while busy; do not rely on the spinner alone.

### Disabled

Prefer `disabled` for a native button:

```html
<button class="cui-btn cui-btn--primary cui-btn--md" type="button" disabled>Nicht verfügbar</button>
```

For a link that must stay focusable (so its explanation can be reached), drop `href` and use
`role="link"` + `aria-disabled="true"`:

```html
<a class="cui-btn cui-btn--primary cui-btn--md" role="link" aria-disabled="true">
  Antrag (derzeit nicht verfügbar)
</a>
```

Do not use `href="#"` for a disabled action.

## Button group

One visually joined control. It only groups existing buttons; manage the selected state yourself
(`aria-pressed` for a toggle group, or `aria-current` for navigation).

```html
<div class="cui-btn-group" role="group" aria-label="Ansicht umschalten">
  <button class="cui-btn cui-btn--outline cui-btn--sm" type="button" aria-pressed="true">Liste</button>
  <button class="cui-btn cui-btn--outline cui-btn--sm" type="button" aria-pressed="false">Kacheln</button>
  <button class="cui-btn cui-btn--outline cui-btn--sm" type="button" aria-pressed="false">Kalender</button>
</div>
```

`cui-btn-group--vertical` stacks the group.

## Close button

A 32×32 control for alerts, modals and toasts. Always give it an accessible name.

```html
<button class="cui-close" type="button" aria-label="Dialog schließen">
  <span aria-hidden="true" style="font-size: 1.8rem; line-height: 1">×</span>
</button>
```

On a dark surface add `cui-close--dark`. The inline style on the glyph is only to size the character;
prefer an inline SVG in production if you need pixel-perfect alignment:

```html
<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
  <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
</svg>
```

### Accessibility

- Use `<button>` for actions; use `<a href>` only for navigation. Screen readers announce the role.
- Keep the visible label meaningful. “Mehr” / “Hier klicken” is not a name.
- `aria-pressed` is only valid for toggle buttons; do not add it to ordinary buttons.
- The icon-only modifier leaves the label in the DOM if you also include
  `<span class="cui-btn__label cui-visually-hidden">…</span>`; otherwise use `aria-label`.
- Minimum target size: use `cui-btn--lg` where the 44×44 CSS px target matters.
