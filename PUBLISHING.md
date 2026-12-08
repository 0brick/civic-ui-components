# Publishing to GitHub and npm

The package is ready to publish as **`civic-ui-components`**. The name was free on npm at the time of
writing; re-check before the first publish.

## 0. Pre-flight (5 minutes)

```bash
# Name still free?
npm view civic-ui-components version   # should print "404 Not Found"

# Build and verify
npm ci
npm run check          # build + axe (light, dark, dialog, 320px)

# Inspect exactly what will be uploaded
npm pack --dry-run
```

Adjust these values before publishing if your repo differs:

| Field | Current value | File |
| --- | --- | --- |
| `name` | `civic-ui-components` | `package.json` |
| `repository.url` | `github.com/0brick/civic-ui-components` | `package.json` |
| `homepage` / `bugs` | same repo | `package.json` |
| `author` | `Felix L <fjl@posteo.de>` | `package.json` |

If the name is taken, publish under a scope and update imports:

```json
{ "name": "@0brick/civic-ui-components" }
```

```bash
npm publish --access public
npm install @0brick/civic-ui-components
```

The `files` field limits the tarball to `dist`, `src`, `docs`, `examples`, `README.md`,
`CHANGELOG.md`, `PUBLISHING.md`, `CONTRIBUTING.md`, `SECURITY.md` and `LICENSE`. `node_modules` is
never uploaded.

## 1. Put it on GitHub

Create an empty repository named `civic-ui-components` (without a README) on GitHub, then:

```bash
git init
git add .
git commit -m "feat: framework-agnostic Civic UI components port"
git branch -M main
git remote add origin git@github.com:0brick/civic-ui-components.git
git push -u origin main
```

The repository intentionally ships **no GitHub Actions workflow** at the moment; it is used as a
plain Git remote, so run `npm ci && npm run check` locally before pushing. To publish from CI later,
add a workflow that runs `npm ci && npm run check` and then `npm publish --provenance` with an
`NPM_TOKEN` secret.

Until then the package can be installed straight from the repository:

```bash
npm install git+https://github.com/0brick/civic-ui-components.git
```

npm runs the `prepare` script, which builds `dist/` after cloning, so installation works even though
build output is not committed. (`github:0brick/civic-ui-components` refers to the same repository,
but is resolved over SSH, so it needs SSH keys.)

## 2. Prepare npm authentication

```bash
npm login
npm whoami
```

Use **2FA** on the npm account holding the package. For interactive publishes npm asks for the
one-time password:

```bash
npm publish --access public --otp=123456
```

If you later add a publish workflow, create an npm **Automation** access token (Bypass 2FA) and store
it as the repository secret `NPM_TOKEN` (Settings → Secrets and variables → Actions → New repository
secret). Never commit a token.

## 3. Publish

```bash
# From a clean working tree
# Keep 1.0.0 for the first release; later use `npm version patch|minor|major`.
npm run check
npm publish --access public
```

The `prepublishOnly` script rebuilds `dist` automatically.

Verify:

```bash
npm view civic-ui-components
npm view civic-ui-components dist.tarball
```

Then test a real install in a temporary folder:

```bash
mkdir /tmp/civic-check && cd /tmp/civic-check
npm init -y
npm install civic-ui-components
ls node_modules/civic-ui-components/dist
```

Open the package on jsDelivr/unpkg:

```
https://cdn.jsdelivr.net/npm/civic-ui-components@1/dist/civic-ui.css
https://cdn.jsdelivr.net/npm/civic-ui-components@1/dist/civic-ui.global.js
```

## 4. Releases and versioning

Use [Semantic Versioning](https://semver.org/):

| Change | Version |
| --- | --- |
| Bug fix, docs, a11y fix without markup changes | patch (`1.0.1`) |
| New component, new modifier, backwards-compatible token | minor (`1.1.0`) |
| Renamed/removed class, changed required markup | major (`2.0.0`) |

Recommended flow:

```bash
npm version patch       # bumps package.json, creates commit + tag
git push --follow-tags
```

Then create a GitHub Release from the tag and publish manually from your machine (there is no
release-triggered workflow right now):

```bash
npm publish --access public
```

`--provenance` only works in a supported CI environment (GitHub Actions, GitLab CI); locally npm
just prints a warning. Add it once a publish workflow exists.

## 5. GitHub release notes

Use the entries from [CHANGELOG.md](CHANGELOG.md). For `1.0.0`, summarise:

- framework-agnostic, zero-dependency port;
- 27 documented component patterns + native dialog modal;
- light/dark themes, reduced motion, forced colors;
- axe-checked demo and docs.

Add the demo link and the install command.

## 6. After the first publish

- [ ] Add the npm link and version badge to the README (already prepared).
- [ ] Pin the exact CSS/JS version in docs/CDN examples (`@1` floats to latest 1.x).
- [ ] Enable “Require 2FA and disallow tokens” for the package on npm (Package settings).
- [ ] Add the repository to Dependabot/CodeQL if desired.
- [ ] Tag the GitHub release and attach the generated `civic-ui-components-1.0.0.tgz` if you want a
      downloadable artifact (npm already hosts it).
- [ ] Re-run `npm run test:a11y` after any CSS change before the next release.

## Common errors

| Error | Cause / fix |
| --- | --- |
| `E404` on `npm view` | Good news: the name is free (or the registry is unreachable). |
| `403 Forbidden — You do not have permission` | Not logged in, wrong account, or the name is owned by someone else. |
| `EOTP` | npm requires a one-time password: add `--otp=123456` or publish through the 2FA-enabled web UI/CI token. |
| `402 Payment Required` | A scoped package was published without `--access public`. |
| `EPUBLISHCONFLICT` | The exact version already exists. Bump the version; never reuse it. |
| Package has no CSS/JS | `files` excludes it or the build was not run. Run `npm run build` and `npm pack --dry-run`. |
| Git install has no `dist/` | The `prepare` script did not run (`--ignore-scripts`) or the `github:` shorthand failed on missing SSH keys. Use the `git+https` URL and install without `--ignore-scripts`. |
| Provenance warning | Running outside supported CI, or `id-token: write` is missing. |

## Deprecating or unpublishing

```bash
npm deprecate civic-ui-components@1.0.0 "Use 1.0.1: fixes focus outline in Safari."
npm unpublish civic-ui-components@1.0.0   # only within 72 hours, and avoid it
```

Prefer deprecation and a new patch/minor over unpublishing.

## Final checklist

- [ ] `npm ci && npm run check` passes.
- [ ] `npm pack --dry-run` contains `dist/` (including `fonts.css`), docs, examples, LICENSE, README,
      CHANGELOG and the contributing/security notes.
- [ ] `package.json` name/version/repository/author are correct.
- [ ] README install command and CDN paths use the published name.
- [ ] GitHub repo is public and the local `npm run check` run was green.
- [ ] Version follows SemVer; changelog updated.
- [ ] After publish: `npm view`, fresh install test, badges render, Release created.
