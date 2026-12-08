# Component reference

Every component is a documented HTML pattern plus a CSS file. Only the entries marked **JS** need
`initCivicUI()` (or the classic build). Native controls work without JavaScript.

| Component | CSS file | JS | Documentation |
| --- | --- | --- | --- |
| Button | `button.css` | – | [Actions](actions.md#button) |
| Button group | `button.css` | – | [Actions](actions.md#button-group) |
| Close button | `button.css` | – | [Actions](actions.md#close-button) |
| Alert | `feedback.css` | – | [Feedback](feedback.md#alert) |
| Badge | `feedback.css` | – | [Feedback](feedback.md#badge) |
| Progress bar | `feedback.css` | – | [Feedback](feedback.md#progress-bar) |
| Spinner | `feedback.css` | – | [Feedback](feedback.md#spinner) |
| Status dot | `feedback.css` | – | [Feedback](feedback.md#status-dot) |
| Toast | `feedback.css` | **JS** | [Feedback](feedback.md#toast) |
| Avatar | `avatar.css` | – | [Content](content.md#avatar) |
| Card | `card.css` | – | [Content](content.md#card) |
| Description list | `description-list.css` | – | [Content](content.md#description-list) |
| Empty state | `empty-state.css` | – | [Content](content.md#empty-state) |
| List group | `list-group.css` | – | [Content](content.md#list-group) |
| Placeholder | `placeholder.css` | – | [Content](content.md#placeholder) |
| Quote | `quote.css` | – | [Content](content.md#quote) |
| Stat card | `stat-card.css` | – | [Content](content.md#stat-card) |
| Table | `table.css` | – | [Content](content.md#table) |
| Timeline | `timeline.css` | – | [Content](content.md#timeline) |
| Form fields | `forms.css` | – | [Forms](forms.md) |
| Breadcrumb | `breadcrumb.css` | – | [Navigation](navigation.md#breadcrumb) |
| Pagination | `pagination.css` | – | [Navigation](navigation.md#pagination) |
| Tabs | `tabs.css` | **JS** | [Navigation](navigation.md#tabs) |
| Accordion | `accordion.css` | **JS** | [Navigation](navigation.md#accordion) |
| Dropdown | `dropdown.css` | **JS** | [Navigation](navigation.md#dropdown) |
| Modal | `modal.css` | **JS** (open/close helper) | [Overlays](overlays.md#modal) |
| Tooltip | `tooltip.css` | **JS** (only for Escape) | [Overlays](overlays.md#tooltip) |

## Conventions

- Classes: `cui-block`, `cui-block__element`, `cui-block--modifier`.
- State classes are rare; interactive state lives in ARIA (`aria-expanded`, `aria-selected`,
  `aria-current`, `aria-invalid`) and in the native element (`checked`, `disabled`, `hidden`).
- CSS custom properties are the public theming API; do not override component internals in
  production without checking the [theming guide](../theming.md).
- The markup examples use German copy; the library ships no text, so use your own language and
  translations.

## Copy-paste demo

The [kitchen-sink demo](../../examples/kitchen-sink.html) contains every pattern in one accessible
page, including the JavaScript hooks. It is the fastest way to see the expected markup.
