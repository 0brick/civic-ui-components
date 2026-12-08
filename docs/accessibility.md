# Accessibility

Civic UI Components targets **WCAG 2.2 Level AA**, with the equivalent requirements of
**EN 301 549** and **BITV 2.0** in mind. The target is verified by automated checks and by using the
native platform primitives; it is **not** a third-party certification and does not replace testing
with real users and assistive technology.

## Principles in this port

1. **Use the native element.** Buttons are `<button>`, links are `<a href>`, fields are `<input>`,
   `<select>` or `<textarea>`, modals are `<dialog>`. Native semantics, keyboard behavior, form
   submission and mobile pickers come for free.
2. **ARIA only where needed.** Tabs and accordions add the ARIA relationship and keyboard model that
   native elements do not provide. Dropdowns stay a disclosure (no incomplete `role="menu"`).
3. **Visible state, not color alone.** Status badges, alerts, status dots and avatar presence use
   text, icons or shapes in addition to color.
4. **Every control has a name.** Icon-only buttons require `aria-label`; the label span stays in the
   DOM visually hidden if you use one.
5. **Focus is never lost.** A closed dropdown returns focus to its trigger; `<dialog>` returns focus
   to the invoker natively; `:focus-visible` is visible everywhere.

## Keyboard and ARIA contract

| Component | Keyboard | ARIA / semantics |
| --- | --- | --- |
| Button / link button | `Tab`, `Enter`, `Space` (native) | Real `<button>` or `<a>`; `disabled` or `aria-disabled="true"` |
| Button group | `Tab` between buttons | `role="group"` + `aria-label` |
| Alert | Not focusable unless it contains a control | `role="status"` (polite) for info/success/neutral, `role="alert"` for warning/danger; variant also in visually hidden text |
| Toast | Close button is focusable; timer pauses on focus/hover | Persistent live region (`aria-live="polite"` / `"assertive"`), inserted text is announced |
| Progress | Not focusable by default | `role="progressbar"`, `aria-valuenow/min/max`, `aria-label` |
| Spinner | Not focusable | `role="status"` + visually hidden “Loading …” |
| Text input / textarea | Native | `<label for>`, `aria-describedby` for hint/error, `aria-invalid`, `aria-errormessage`, `required`/`aria-required` |
| Floating label | Native | The label remains a real `<label>`; the visual float is CSS (`:placeholder-shown`) |
| Select | Native picker and keys | `<label for>`; wrapper is purely visual |
| Checkbox / Radio | `Space`, arrow keys inside a radio group (native) | Native input inside `<label>`; the styled box/dot is `aria-hidden` |
| Radio group | Native | `<fieldset>` + `<legend>`, `aria-describedby` for group hint/error |
| Switch | `Space` | `<input type="checkbox" role="switch">`; keep `checked` in sync |
| Search | `Enter` submits | `<form role="search" aria-label>`, label (may be visually hidden), submit button named |
| Tabs | `Tab` enters the tablist, `←/→/↑/↓`, `Home`, `End` | `role="tablist"`, `role="tab"` + `aria-selected`, `aria-controls`, roving `tabindex`; panels `role="tabpanel"` + `aria-labelledby` + `hidden` |
| Accordion | `Tab` to trigger, `Enter`/`Space` | `<button aria-expanded aria-controls>` inside a heading; panel `role="region"`, `aria-labelledby`, closed panels `inert` + `aria-hidden` |
| Dropdown | `Tab`, `Enter`/`Space` to open, `Esc` closes and returns focus, `Tab` through items | Disclosure: `aria-expanded`, `aria-controls`, menu is ordinary links/buttons (no `role="menu"`) |
| Modal | `Esc` closes; `Tab`/`Shift+Tab` stay inside; focus returns to trigger | Native `<dialog>` + `showModal()`; `aria-labelledby` (title) or `aria-label`; `aria-modal` implicit |
| Tooltip | Appears on hover and keyboard focus; `Esc` dismisses without moving focus | Trigger `aria-describedby` → `role="tooltip"`; stays in the DOM so it can be described |
| Breadcrumb | Links are normal tab stops | `<nav aria-label>` + `<ol>`; last item plain text with `aria-current="page"`; separators `aria-hidden` |
| Pagination | Normal links/buttons | `<nav aria-label>` + list; current page `aria-current="page"`; each page link has an accessible name |
| Table | Native table navigation | `<caption>`, `<th scope="col|row">`; numeric cells right-aligned but still text |

## Forms checklist

The component CSS cannot enforce this; the markup must connect everything:

```html
<div class="cui-field">
  <label class="cui-field__label" for="email">
    E-Mail <span class="cui-field__required" aria-hidden="true">*</span>
  </label>
  <input
    class="cui-field__control cui-field__control--error"
    id="email"
    type="email"
    required
    aria-required="true"
    aria-invalid="true"
    aria-describedby="email-error"
    aria-errormessage="email-error"
  />
  <p class="cui-field__error" id="email-error">Bitte geben Sie eine gültige Adresse ein.</p>
</div>
```

- One `<label>` per control, with `for`/`id` (or wrap the control).
- Hint/error text gets an `id` and is referenced via `aria-describedby`. An error replaces the hint.
- `aria-invalid="true"` only while the field is invalid; remove it when the error is resolved.
- Required fields: `required` plus a visible marker. The asterisk is `aria-hidden`; the `required`
  state is announced by the browser.
- Do not use placeholders as labels. Floating labels still need `placeholder=" "` for the CSS.

## Focus, motion and contrast

- `:focus-visible` draws a 2px teal outline with 2px offset globally. Do not remove it.
- Inputs use a tinted halo plus a transparent outline; in Windows high-contrast/forced-colors mode
  the transparent outline is the only remaining cue, so it must not be removed.
- `prefers-reduced-motion: reduce` reduces every transition/animation to 0.01 ms; spinners slow to
  1.4 s instead of stopping. Add `data-cui-motion="essential"` only if a motion is the message.
- Control outlines use `--cui-border-control` (3:1 against the page). Dividers use `--cui-border`
  and are decorative.
- Reflow: the demo is tested at 320 px; tables and pagination scroll inside their own containers.
- Touch targets: buttons are at least 34–40 px tall depending on size; for a 44 px target use
  `cui-btn--lg` or add padding in your layout.

## Dark mode and dark bands

Both palettes are checked with axe for text contrast. If you override tokens, re-check the pairs
(especially `--cui-text-muted` on `--cui-bg-subtle` and `--cui-link` on `--cui-surface`).

## Verification

Automated:

```bash
npm run test:a11y
```

This launches the system Chrome (`CHROME_PATH` overrides `/usr/bin/google-chrome`), injects axe-core
and checks the kitchen-sink demo in light mode, dark mode and with the dialog open, plus a 320 px
reflow check. It fails the command on any violation.

Manual, before shipping a site:

1. Tab through the page. Every interactive element must show focus in a logical order.
2. Operate tabs, accordion, dropdown and dialog with the keyboard only.
3. Check the dialog: focus starts inside, `Tab` cycles, `Esc` closes, focus returns to the opener.
4. Zoom to 200 % and set the viewport to 320 px; no horizontal page scroll, no clipped content.
5. Run NVDA + Firefox or VoiceOver + Safari through one form, one accordion and one dialog.
6. Check Windows High Contrast mode (forced colors) for checkboxes, radios, switches and focus.
7. Check `prefers-reduced-motion` (operating system setting).

Useful free tools: axe DevTools, WAVE, Accessibility Insights, WebAIM Contrast Checker, browser
accessibility panes. Automated tools catch roughly a third of issues; keyboard and screen-reader
testing catch the rest.

## Known limitations

- **No certification.** The project states a conformance target and tests against it; it does not
  carry a BITV/EN 301 549 audit certificate.
- **Content is yours.** Alt text, heading order, link text, language (`lang`), page titles and form
  validation messages are the host app's responsibility.
- **Toast announcements** depend on the screen reader/browser combination. The regions exist before
  the first toast, which avoids the most common failure, but very fast successive toasts may be
  coalesced.
- **Tooltips** are supplementary hints. Never put essential instructions only in a tooltip; keep the
  same information in visible text or an `aria-describedby` hint.
- **Native `<dialog>`** requires a modern browser. There is no JavaScript fallback dialog; the
  supported browser list is in the README.
- **Dropdown** is a disclosure, not an ARIA menu. It therefore does not implement first-letter
  navigation or `role="menuitem"`; Tab moves through the items, which is the recommended pattern for
  navigation menus.
- **Tables** are semantic but unsorted. Sorting/filtering needs your own logic and `aria-sort`
  updates.
- The demo’s “disabled” pagination link uses `aria-disabled="true"` and `tabindex="-1"`; if you need
  it announced, add visually hidden text explaining why it is unavailable.
