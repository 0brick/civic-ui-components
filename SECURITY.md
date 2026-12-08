# Security

## Supported versions

| Version | Supported |
| --- | --- |
| 1.x | Yes |

## Reporting a vulnerability

Please report security issues privately to **fjl@posteo.de**. Include the affected version, a
minimal reproduction, and the impact. Do not open a public issue before a fix is available.

You can expect an acknowledgement within a few days. Once a fix is released, the issue and the
affected versions will be listed in [CHANGELOG.md](CHANGELOG.md).

## Security model

- **No runtime dependencies.** `npm audit --omit=dev` reports zero vulnerabilities; the published
  runtime files are CSS (plus an optional `fonts.css`), one ESM file, one classic-script file and
  TypeScript declarations. `axe-core` and `playwright-core` are dev-only tools for testing.
- **No HTML injection.** The JavaScript creates elements with `document.createElement` and sets
  text via `textContent`; it never assigns untrusted strings to `innerHTML`.
- **No third-party requests.** No fonts, images, analytics, cookies or network calls are made by the
  package. Self-host it to keep the CSP and GDPR story intact.
- **No storage.** The library does not read or write `localStorage`, cookies or IndexedDB. Persisting
  the color mode is left to the host app.
- **Sanitization is your responsibility.** The components accept URLs and content from your app.
  Validate/allowlist `href` values (block `javascript:`, `vbscript:`, unexpected `data:`), sanitize
  user HTML before rendering it, and use a strict Content Security Policy.
- **CSP.** The library contains no inline scripts. Progress bars use a `style` attribute for their
  width; either allow `style-src 'unsafe-inline'` or set widths through the CSSOM from your own
  script. Avoid the CDN in a `script-src 'self'` policy.

## Scope

Out of scope for this repository: vulnerabilities in the host application, its server, its
authentication, its content, or third-party services. Report those to the respective owner.

## Disclosure timeline

We aim to validate a report within 7 days and ship a fix or mitigation within 30 days for confirmed
issues, coordinating the disclosure date with the reporter.
