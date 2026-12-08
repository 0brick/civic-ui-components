# Feedback

## Alert

```html
<div class="cui-alert cui-alert--info" role="status">
  <span class="cui-alert__icon" aria-hidden="true">
    <svg viewBox="0 0 20 20" width="20" height="20">
      <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6" />
      <path d="M10 9v5M10 6h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
    </svg>
  </span>
  <div class="cui-alert__body">
    <p class="cui-alert__title"><span class="cui-visually-hidden">Hinweis: </span>Neue Öffnungszeiten</p>
    <div class="cui-alert__text"><p>Ab Montag bis 18 Uhr geöffnet.</p></div>
  </div>
</div>
```

Variants: `cui-alert--info`, `--success`, `--warning`, `--danger`, `--neutral`.

| Variant | Role | Prefix |
| --- | --- | --- |
| info | `status` (polite) | “Hinweis” |
| success | `status` (polite) | “Erfolg” |
| warning | `alert` (assertive) | “Warnung” |
| danger | `alert` (assertive) | “Fehler” |
| neutral | none | none |

The variant is also said in words (visually hidden prefix) because color and icon are not enough for
screen reader users. Keep the prefix translated to your language. Set `role` yourself: do not add
`role="alert"` to a harmless info box.

The close button pattern (optional) uses `cui-alert__close`; removing the alert is your own logic:

```html
<button class="cui-close cui-alert__close" type="button" aria-label="Hinweis schließen"
        onclick="this.closest('.cui-alert').remove()">…</button>
```

If the alert disappears and contained focus, move focus to a sensible element yourself
(`focus-target` equivalent) so keyboard users are not dropped at `<body>`.

## Badge

```html
<span class="cui-badge cui-badge--neutral">Entwurf</span>
<span class="cui-badge cui-badge--success cui-badge--pill">Bezahlt</span>
<span class="cui-badge cui-badge--danger">Überfällig</span>
```

Variants: `neutral`, `primary`, `accent`, `info`, `success`, `warning`, `danger`, `outline`.
`cui-badge--pill` rounds it. Badges are presentational labels; do not put interactive content in
them. If the badge is the only signal of a status, include the status word in the text.

## Progress bar

```html
<div class="cui-progress-wrap">
  <div class="cui-progress-meta">
    <span>Antrag ausgefüllt</span>
    <span>40 %</span>
  </div>
  <div class="cui-progress" role="progressbar" aria-valuenow="40" aria-valuemin="0"
       aria-valuemax="100" aria-label="Antrag ausgefüllt">
    <div class="cui-progress__bar cui-progress__bar--primary" style="width: 40%"></div>
  </div>
</div>
```

Variants: `primary`, `accent`, `success`, `warning`, `danger`; add `cui-progress__bar--striped` for
stripes. Update both `aria-valuenow` and the inline width when progress changes. An indeterminate
task should use the [spinner](#spinner) instead (omit `aria-valuenow` only if you implement
`aria-valuetext`/indeterminate semantics yourself).

## Spinner

```html
<span class="cui-spinner cui-spinner--md" role="status">
  <span class="cui-visually-hidden">Wird geladen …</span>
</span>
```

Sizes: `cui-spinner--sm`, `--md`, `--lg`. The hidden text is the announcement; the visual motion is
decorative. For a region that is already a live region, prefer `aria-busy="true"` on the region and
keep the spinner `aria-hidden` to avoid duplicate announcements.

## Status dot

```html
<span class="cui-status-dot">
  <span class="cui-status-dot__dot cui-status-dot__dot--online" aria-hidden="true"></span>
  <span class="cui-status-dot__label">Online-Dienst verfügbar</span>
</span>
```

Statuses: `neutral`, `online`, `offline`, `busy`, `away`, `success`, `warning`, `danger`. Add
`cui-status-dot__dot--pulse` for a live pulse (disabled under reduced motion). The text label is
required unless the same status is visible elsewhere; the dot is `aria-hidden`.

## Toast

Toasts are created by the JavaScript API so they land in pre-existing live regions:

```js
import { toast } from 'civic-ui-components'

toast('Gespeichert.')
toast({ title: 'Fehler', message: 'Der Antrag konnte nicht gesendet werden.', variant: 'danger' })
toast({ message: 'Läuft im Hintergrund.', duration: 0 }) // stays until dismissed
```

| Option | Default | Meaning |
| --- | --- | --- |
| `message` | `''` | Text |
| `title` | – | Bold heading inside the toast |
| `variant` | `info` | `info`, `success`, `warning`, `danger` |
| `duration` | `5000` | ms until auto-dismiss; `0` = persistent |
| `closeLabel` | `Dismiss notification` | Accessible name of the close button |

`toast()` returns `{ dismiss }`. Durations pause on hover/focus. Warning/danger use the assertive
region; all others the polite region. Do not create your own `role="alert"` toast: use this API.

The generated close button uses `cui-close`, so import `button.css` as well when you load component
files individually (the full `civic-ui.css` already contains it).
