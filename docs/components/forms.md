# Forms

Every field keeps its native control. The shared scaffolding is:

```html
<div class="cui-field">
  <label class="cui-field__label" for="field-id">Label</label>
  <input class="cui-field__control" id="field-id" />
  <p class="cui-field__hint" id="field-id-hint">Hinweis</p>
</div>
```

- `label` → `for` + control `id`.
- Hint/error → `id` + `aria-describedby` on the control.
- Invalid → `aria-invalid="true"` and the error class.
- Required → `required` (+ `aria-required="true"`) and an asterisk with `aria-hidden="true"`.

## Text input

```html
<div class="cui-field">
  <label class="cui-field__label" for="full-name">
    Name <span class="cui-field__required" aria-hidden="true">*</span>
  </label>
  <input
    class="cui-field__control"
    id="full-name"
    name="name"
    type="text"
    autocomplete="name"
    required
    aria-required="true"
    aria-describedby="full-name-hint"
  />
  <p class="cui-field__hint" id="full-name-hint">Bitte exakt wie im Ausweis.</p>
</div>
```

Error state:

```html
<div class="cui-field">
  <label class="cui-field__label" for="email">E-Mail-Adresse</label>
  <input
    class="cui-field__control cui-field__control--error"
    id="email"
    name="email"
    type="email"
    autocomplete="email"
    aria-invalid="true"
    aria-describedby="email-error"
    aria-errormessage="email-error"
  />
  <p class="cui-field__error" id="email-error">Bitte geben Sie eine gültige Adresse ein.</p>
</div>
```

An error replaces the hint (only one `id` at a time); if you need both, reference both ids and keep
the error last. Support is best when `aria-describedby` points at the error text.

## Textarea

```html
<div class="cui-field">
  <label class="cui-field__label" for="message">Nachricht</label>
  <textarea class="cui-field__control" id="message" name="message" rows="5"></textarea>
</div>
```

## Floating label

```html
<div class="cui-floating">
  <input class="cui-floating__control" id="phone" name="phone" type="tel" autocomplete="tel" placeholder=" " />
  <label class="cui-floating__label" for="phone">Telefonnummer (optional)</label>
</div>
```

The label is a real `<label>` and is positioned with CSS. `placeholder=" "` (a space) is required for
the `:placeholder-shown` float; never use it as the actual label. Multiline:
`<div class="cui-floating cui-floating--multiline">` with a `<textarea class="cui-floating__control" rows="4">`.
Error text uses `cui-floating__error`; the wrapper gets `cui-floating--error`.

## Select

A styled native `<select>`: keyboard, mobile picker and screen-reader behavior stay native.

```html
<div class="cui-field">
  <label class="cui-field__label" for="topic">Anliegen</label>
  <div class="cui-select">
    <select class="cui-select__control" id="topic" name="topic">
      <option value="">Bitte wählen</option>
      <option value="pass">Passangelegenheiten</option>
      <option value="melde">Meldeangelegenheiten</option>
    </select>
    <span class="cui-select__chevron" aria-hidden="true"></span>
  </div>
</div>
```

The chevron is decorative. Do not replace the native select with a custom listbox unless you are
ready to implement the full keyboard and ARIA pattern.

## Checkbox

```html
<div class="cui-choice-field">
  <label class="cui-check">
    <input class="cui-check__input" type="checkbox" name="privacy" required />
    <span class="cui-check__box" aria-hidden="true">
      <svg class="cui-check__icon" viewBox="0 0 16 16" width="11" height="11">
        <path d="M2 8l4 4 8-8" fill="none" stroke="currentColor" stroke-width="2.4"
              stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </span>
    <span class="cui-check__label">Ich habe die Datenschutzhinweise gelesen.</span>
  </label>
</div>
```

The native input is visually hidden but still focusable; the box is `aria-hidden`. Hint/error go
below the label with `cui-field__hint` / `cui-field__error` and `cui-choice-field__message`, tied to
the input via `aria-describedby`.

## Radio group

```html
<fieldset class="cui-radio-group">
  <legend class="cui-field__label">Bevorzugter Kontaktweg</legend>
  <div class="cui-radio-group__options">
    <label class="cui-radio">
      <input class="cui-radio__input" type="radio" name="contact" value="email" checked />
      <span class="cui-radio__dot" aria-hidden="true"></span>
      <span class="cui-radio__label">E-Mail</span>
    </label>
    <label class="cui-radio">
      <input class="cui-radio__input" type="radio" name="contact" value="phone" />
      <span class="cui-radio__dot" aria-hidden="true"></span>
      <span class="cui-radio__label">Telefon</span>
    </label>
  </div>
</fieldset>
```

`cui-radio-group--inline` lays the options in a row. Same `name` on all radios is what makes them one
native group (arrow-key navigation comes from the browser). Group hint/error: put
`aria-describedby`/`aria-invalid` on the `<fieldset>`? Native fieldsets do not support states
consistently; if you need an error for the group, put it on the first radio or wrap the group in a
`div role="radiogroup"` with `aria-invalid`, `aria-errormessage` and the `<fieldset>` inside. The demo
uses a hint on the fieldset and it is announced as part of the group description in current browsers.

## Switch

```html
<div class="cui-choice-field">
  <label class="cui-switch">
    <input class="cui-switch__input" type="checkbox" role="switch" name="newsletter" checked />
    <span class="cui-switch__track" aria-hidden="true"><span class="cui-switch__thumb"></span></span>
    <span class="cui-switch__label">Newsletter abonnieren</span>
  </label>
</div>
```

The native `checked` state is the source of truth; keep it in sync with your state. Do not set a
static `aria-checked="true"` unless you also update it on every change, or the announced state will
drift from the visual switch. `cui-switch__message` indents hint/error under the label.

## Search field

```html
<form class="cui-search-field" role="search" aria-label="Seitensuche" action="/suche" method="get">
  <label class="cui-visually-hidden" for="site-search">Suchbegriff</label>
  <svg class="cui-search-field__icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
    <circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="1.8" />
    <path d="M13.2 13.2L18 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
  </svg>
  <input class="cui-search-field__input" id="site-search" type="search" name="q" placeholder="Suchen …" />
  <button class="cui-search-field__submit" type="submit" aria-label="Suche starten">
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <path d="M4 10h12m0 0l-5-5m5 5l-5 5" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
</form>
```

Sizes: `cui-search-field--sm`, `--md` (default), `--lg`. The form is a named `search` landmark; give
multiple search fields distinct `aria-label`s.

## Validation notes

The library provides styling only. Use the platform's constraint validation
(`required`, `pattern`, `minlength`, `setCustomValidity`) or your framework's form library, and:

- set `aria-invalid` only while the field has an error;
- connect the error text with `aria-describedby` and keep the message next to the field;
- move focus to the first invalid field after submit;
- keep error messages specific (“Bitte geben Sie eine gültige E-Mail-Adresse ein.”).
