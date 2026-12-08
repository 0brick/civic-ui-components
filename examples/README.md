# Examples

## Kitchen sink

`kitchen-sink.html` shows every ported component on one accessible page, using the built files in
`../dist/`.

From the repository root:

```bash
npm run build
# open examples/kitchen-sink.html in a browser, or serve the repo:
npx serve .
```

It loads only local files: no fonts, images, analytics or other network requests. The same page is
used by `npm run test:a11y` (axe in Chrome, light + dark + open dialog + 320 px reflow).

## Framework snippets

Copy-paste examples for React, Svelte, Vue and Astro live in
[docs/getting-started.md](../docs/getting-started.md#5-framework-notes).
