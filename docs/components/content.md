# Content

## Avatar

Initials fallback, optional presence state. When the name is already visible next to the avatar, keep
it decorative (`alt=""` or `aria-hidden` on the initials) so it is not read twice.

```html
<span class="cui-avatar cui-avatar--md cui-avatar--circle">
  <span class="cui-avatar__initials" aria-hidden="true">FL</span>
  <span class="cui-visually-hidden">Felix L</span>
</span>

<span class="cui-avatar cui-avatar--lg cui-avatar--circle">
  <img src="/team/felix.jpg" alt="Felix L" />
  <span class="cui-avatar__status cui-avatar__status--online" aria-hidden="true"></span>
  <span class="cui-visually-hidden">Online</span>
</span>
```

Sizes: `--sm`, `--md`, `--lg`, `--xl`. Shapes: `--circle`, `--square`. Presence states: `neutral`,
`online`, `offline`, `busy`, `away`, `success`, `warning`, `danger` (each differs in shape as well as
color). Decorative use inside a named card/dropdown: omit the visually hidden name.

## Card

The card is a container; you choose the semantic wrapper. A whole-card link must be **one** `<a>` with
no links inside it. If you need clickable email/phone/meta links, use a `<div>` card instead.

### Grid teaser

```html
<a class="cui-card cui-card--grid cui-card--default" href="/wohnsitz">
  <div class="cui-card__media cui-card__media--cover">
    <img src="/images/stadt.jpg" alt="" loading="lazy" />
  </div>
  <div class="cui-card__body">
    <span class="cui-eyebrow">Service</span>
    <h3 class="cui-card__title">Wohnsitz anmelden</h3>
    <div class="cui-card__content"><p>In wenigen Schritten online erledigen.</p></div>
    <span class="cui-card__action">
      Mehr erfahren <span class="cui-card__action-icon" aria-hidden="true">→</span>
    </span>
  </div>
</a>
```

Appearances: `cui-card--default` (shadow), `--outlined` (border), `--flat` (transparent).
Accent edge: `cui-card--accent-top` or `--accent-start` plus `--cui-card-accent` if you want a
different color. Themed surface: `cui-card--themed` with `--cui-card-bg`, `--cui-card-text`,
`--cui-card-heading` (or `data-cui-theme="dark"`).

### Row

```html
<a class="cui-card cui-card--row" href="/meldung">
  <div class="cui-card__media cui-card__media--row">
    <img src="/images/meldung.jpg" alt="" loading="lazy" />
  </div>
  <div class="cui-card__body">
    <div class="cui-card__row-meta">
      <time datetime="2026-12-03">3. Dezember 2026</time>
      <span class="cui-card__category">Verkehr</span>
    </div>
    <h3 class="cui-card__title">Neue Buslinie ab Januar</h3>
    <p class="cui-card__text">Die Linie 42 fährt künftig bis zum Rathaus.</p>
  </div>
</a>
```

Rows stack with their own separators; place them inside a single container rather than a grid.

### Person

```html
<div class="cui-card cui-card--person cui-card--outlined">
  <span class="cui-avatar cui-avatar--lg cui-avatar--circle">
    <span class="cui-avatar__initials" aria-hidden="true">FL</span>
    <span class="cui-visually-hidden">Felix L</span>
  </span>
  <div class="cui-card__body">
    <span class="cui-card__name">Felix L</span>
    <p class="cui-card__subtitle">Referat Digitale Verwaltung</p>
    <dl class="cui-card__contact">
      <dt>E-Mail</dt>
      <dd><a href="mailto:fjl@posteo.de">fjl@posteo.de</a></dd>
    </dl>
  </div>
</div>
```

The person layout is intentionally not a whole-card link so contact links stay separately clickable.
`cui-card__number` adds a kicker over the title (`01`, `02`, …).

## Description list

```html
<dl class="cui-description-list cui-description-list--inline">
  <div class="cui-description-list__row">
    <dt class="cui-description-list__term">Gebühr</dt>
    <dd class="cui-description-list__value cui-description-list__value--emphasis">15,00 €</dd>
  </div>
  <div class="cui-description-list__row">
    <dt class="cui-description-list__term">Bearbeitung</dt>
    <dd class="cui-description-list__value">5 Werktage</dd>
  </div>
</dl>
```

Layouts: `--inline` (term and value side by side, stacking below 480 px), `--stacked` (uppercase term
above the value). Sizes: `--sm`, `--md`, `--lg`. Add a copy button with
`cui-description-list__copy` for IBANs or codes; wire the clipboard logic yourself and announce
success via a toast or live region.

## Empty state

```html
<div class="cui-empty-state cui-empty-state--panel">
  <div class="cui-empty-state__inner">
    <span class="cui-empty-state__icon">
      <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor"
           stroke-width="2" aria-hidden="true">…</svg>
    </span>
    <h3 class="cui-empty-state__title">Keine Termine gefunden</h3>
    <p class="cui-empty-state__text">Bitte wählen Sie einen anderen Tag.</p>
    <div class="cui-empty-state__actions">
      <button class="cui-btn cui-btn--outline cui-btn--sm" type="button">Filter zurücksetzen</button>
    </div>
  </div>
</div>
```

Use `cui-empty-state--page` (with `.cui-section` + `.cui-container` if you want the page spacing) for
a 404 or a whole-page empty state. The heading level should match the page outline.

## List group

```html
<ul class="cui-list-group">
  <li>
    <a class="cui-list-group__item" href="/faq">
      <span>
        <strong>Häufige Fragen</strong>
        <span class="cui-list-group__desc">Antworten zu Anträgen und Terminen</span>
      </span>
      <span class="cui-list-group__badge cui-badge cui-badge--neutral">12</span>
    </a>
  </li>
  <li>
    <a class="cui-list-group__item cui-list-group__item--active" href="/kontakt" aria-current="page">
      <span><strong>Kontakt</strong></span>
    </a>
  </li>
</ul>
```

`--flush` removes the outer frame. Disabled rows use `cui-list-group__item--disabled` plus
`aria-disabled="true"`; remove the `href` or block navigation, because opacity alone does not disable
a link.

## Placeholder

```html
<span class="cui-placeholder cui-placeholder--md" style="width: 120px" aria-hidden="true"></span>
```

Skeleton blocks are `aria-hidden`. Announce loading in text (`role="status"` / `aria-busy`) instead.
Rounded variants: `--sm`, `--md`, `--lg`, `--pill`; add `cui-placeholder--animated` for the shimmer.

## Quote

```html
<figure class="cui-quote cui-quote--mark cui-quote--lg">
  <svg class="cui-quote__mark" viewBox="0 0 32 24" width="40" height="30" aria-hidden="true">
    <path d="M0 24V13.5C0 6 4.5 1 12 0l1.5 3.5C8 5 5.5 8 5.5 12H12V24H0zm18 0V13.5C18 6 22.5 1 30 0l1.5 3.5C26 5 23.5 8 23.5 12H30V24H18z"
          fill="currentColor" />
  </svg>
  <blockquote class="cui-quote__text"><p>„Gute Verwaltung erklärt den Weg.“</p></blockquote>
  <figcaption class="cui-quote__author">
    <span><strong>Leitlinie</strong><span class="cui-quote__role">Stand 2026</span></span>
  </figcaption>
</figure>
```

Appearances: `--mark` (large quotation mark), `--border` (inline pull-quote), `--card` (raised box).
Sizes: `--md`, `--lg`. Alignment: `cui-align-left|center|right` on the figure. Avatar:
`cui-quote__avatar` with `alt=""` when the name is in the caption.

## Stat card

```html
<div class="cui-stat-card">
  <div class="cui-stat-card__top">
    <p class="cui-stat-card__label">Offene Anträge</p>
  </div>
  <p class="cui-stat-card__value">128</p>
  <p class="cui-stat-card__trend cui-stat-card__trend--good">
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">…</svg>
    <span><span class="cui-visually-hidden">Steigend um </span>12 %</span>
  </p>
</div>
```

Appearance: default dashboard tile, or `cui-stat-card--highlight` with `--cui-stat-card-accent` for a
figure inside a content page. Trend classes: `--good`, `--bad`, `--flat`; put the direction (“steigend
/ sinkend”) in visually hidden text because the arrow is `aria-hidden`. Progress and action slots use
`cui-stat-card__progress` / `cui-stat-card__action`.

## Table

A plain semantic table. There is no sorting/filtering JavaScript; update `aria-sort` yourself if you
add it.

```html
<div class="cui-table-wrap">
  <table class="cui-table cui-table--sticky">
    <caption class="cui-table__caption">Sprechzeiten</caption>
    <thead>
      <tr>
        <th scope="col">Tag</th>
        <th scope="col">Zeit</th>
        <th scope="col" class="cui-table__num">Wartende</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Montag</th>
        <td>8:00–16:00</td>
        <td class="cui-table__num">12</td>
      </tr>
    </tbody>
  </table>
</div>
```

Modifiers: `--compact`, `--striped`, `--sticky` (sticky header). The wrapper scrolls horizontally on
narrow screens instead of pushing the page wider. Use `scope="row"` for row headers.

## Timeline

```html
<ol class="cui-timeline">
  <li class="cui-timeline__item">
    <span class="cui-timeline__marker" aria-hidden="true"></span>
    <div class="cui-timeline__body">
      <span class="cui-timeline__date">3. Dezember 2026</span>
      <h4 class="cui-timeline__title">Antrag eingegangen</h4>
      <p class="cui-timeline__text">Die Unterlagen werden geprüft.</p>
    </div>
  </li>
</ol>
```

Use `<ol>` (the order matters). Heading levels inside the timeline should continue the page outline.
