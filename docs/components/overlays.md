# Overlays

## Modal

The modal is a native `<dialog>`. Open it with `showModal()` — via the data attribute or the JS
helper — not with the `open` attribute. Only `showModal()` puts it in the top layer, makes the rest of
the page inert, enables native Escape and restores focus to the invoker on close.

```html
<button class="cui-btn cui-btn--primary cui-btn--md" type="button" data-cui-modal-open="appointment">
  Termin buchen
</button>

<dialog class="cui-modal cui-modal--md" id="appointment" aria-labelledby="appointment-title">
  <div class="cui-modal__header">
    <h2 class="cui-modal__title" id="appointment-title">Termin bestätigen</h2>
    <button class="cui-close" type="button" data-cui-modal-close aria-label="Dialog schließen">
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
    </button>
  </div>
  <div class="cui-modal__body">
    <p>Möchten Sie den Termin verbindlich buchen?</p>
  </div>
  <div class="cui-modal__footer">
    <button class="cui-btn cui-btn--ghost cui-btn--md" type="button" data-cui-modal-close>Abbrechen</button>
    <button class="cui-btn cui-btn--primary cui-btn--md" type="button" data-cui-modal-close>Bestätigen</button>
  </div>
</dialog>
```

Without the data attributes:

```js
import { openModal, closeModal } from 'civic-ui-components'

openModal('appointment')          // id string or the <dialog> element
closeModal('appointment')
```

Sizes (centered): `cui-modal--sm` (420 px), `--md` (620 px), `--lg` (900 px). The close
button uses `cui-close` from `button.css`; import it too when you load component files
individually (the full `civic-ui.css` includes it).

### Drawer

Use `cui-modal--end` (right) or `--start` (left). It fills the viewport height; the header stays
visible and the body scrolls.

```html
<dialog class="cui-modal cui-modal--end" aria-labelledby="filters-title">
  <div class="cui-modal__header">
    <h2 class="cui-modal__title" id="filters-title">Filter</h2>
    <button class="cui-close" type="button" data-cui-modal-close aria-label="Filter schließen">×</button>
  </div>
  <div class="cui-modal__body">…</div>
</dialog>
```

### Details

- Always name the dialog: `aria-labelledby` pointing at the visible title, or `aria-label` if there
  is no visible title.
- Close buttons outside the header also work: `data-cui-modal-close` closes the surrounding dialog.
- Clicking the backdrop closes by default; add `data-cui-modal-static` to the `<dialog>` to disable
  that (for destructive confirmations).
- The page behind the dialog does not scroll (`body:has(dialog[open])`).
- Put exactly one primary action and one cancel action in the footer; do not auto-focus a destructive
  action.
- Do not nest dialogs. For a second step, change the content inside the same dialog.

## Tooltip

Tooltips are CSS-driven and stay in the DOM, so `aria-describedby` keeps working. JavaScript is only
needed for Escape dismissal.

```html
<span class="cui-tooltip-wrap" data-cui-tooltip>
  <button class="cui-btn cui-btn--ghost cui-btn--sm" type="button" aria-describedby="tip-1">
    Was bedeutet das?
  </button>
  <span class="cui-tooltip cui-tooltip--top" id="tip-1" role="tooltip">
    Tooltips erklären kurz ein Symbol oder eine Abkürzung.
  </span>
</span>
```

Placements: `cui-tooltip--top` (default), `--bottom`, `--left`, `--right`. Behavior:

- Shows on hover and `:focus-within` (keyboard users get it too).
- Stays visible while the pointer moves onto it (an invisible bridge fills the gap).
- `Escape` hides it without moving focus; the included JS handles the dismissal flag and clears it
  when the pointer/focus leaves.

Keep tooltip text short and non-essential: the same information must also be available in visible text
or in the trigger's accessible name/description. Do not put interactive content, images or long
paragraphs in a tooltip.
