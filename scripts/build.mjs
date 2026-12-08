#!/usr/bin/env node
// Dependency-free build: concatenates the CSS layers into dist/civic-ui.css,
// copies the per-layer files, and wraps the ESM behavior module into a
// classic-script build that auto-initializes on DOMContentLoaded.
import { mkdir, readFile, writeFile, copyFile, readdir, rm } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const read = (p) => readFile(join(root, p), 'utf8')

const STYLES = ['tokens.css', 'base.css', 'utilities.css']
const COMPONENTS = [
  'button.css',
  'feedback.css',
  'avatar.css',
  'placeholder.css',
  'card.css',
  'quote.css',
  'description-list.css',
  'list-group.css',
  'empty-state.css',
  'stat-card.css',
  'timeline.css',
  'table.css',
  'forms.css',
  'breadcrumb.css',
  'pagination.css',
  'tabs.css',
  'accordion.css',
  'dropdown.css',
  'modal.css',
  'tooltip.css'
]

const banner = `/*! Civic UI Components v${JSON.parse(await read('package.json')).version}
 * Framework-agnostic, accessible components for public-sector sites.
 * MIT License. https://github.com/0brick/civic-ui-components
 */
`

const parts = []
for (const name of STYLES) {
  parts.push(`/* ---- ${name} ---- */\n${await read(`src/styles/${name}`)}`)
}
for (const name of COMPONENTS) {
  parts.push(`/* ---- components/${name} ---- */\n${await read(`src/components/${name}`)}`)
}

const css = `${banner}\n${parts.join('\n\n')}\n`

await rm(dist, { recursive: true, force: true })
await mkdir(join(dist, 'components'), { recursive: true })
await writeFile(join(dist, 'civic-ui.css'), css)

for (const name of STYLES) {
  await copyFile(join(root, 'src/styles', name), join(dist, name))
}
await copyFile(join(root, 'src/fonts.css'), join(dist, 'fonts.css'))
for (const name of COMPONENTS) {
  await copyFile(join(root, 'src/components', name), join(dist, 'components', name))
}

// Behavior module: stays ESM for bundlers and import maps.
const esm = await read('src/js/civic-ui.js')
await writeFile(join(dist, 'civic-ui.js'), esm)
await copyFile(join(root, 'src/js/civic-ui.d.ts'), join(dist, 'civic-ui.d.ts'))

// Classic-script build: same module with the export list replaced by a
// global assignment and an automatic init once the DOM is ready.
const exportStart = esm.lastIndexOf('export {')
if (exportStart === -1) throw new Error('src/js/civic-ui.js must end with an `export { … }` block')
const body = esm.slice(0, exportStart)
const exported = esm
  .slice(exportStart)
  .replace(/^export\s*\{/, '')
  .replace(/\}\s*$/, '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)
  .map((s) => s.split(/\s+as\s+/).pop())

const globalBuild = `/*! Civic UI Components — classic script build (auto-initializes) */
(function () {
${body}
  function autoInit() {
    initCivicUI(document)
  }
  window.CivicUI = { ${exported.join(', ')} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoInit)
  else autoInit()
})()
`
await writeFile(join(dist, 'civic-ui.global.js'), globalBuild)

const sizes = await Promise.all(
  ['civic-ui.css', 'civic-ui.js', 'civic-ui.global.js'].map(async (f) => {
    const s = await readFile(join(dist, f), 'utf8')
    return `${f.padEnd(20)} ${(Buffer.byteLength(s) / 1024).toFixed(1)} kB`
  })
)
const componentFiles = await readdir(join(dist, 'components'))
console.log(`Built dist/ with ${componentFiles.length} component stylesheets:`)
console.log(sizes.map((s) => `  ${s}`).join('\n'))
