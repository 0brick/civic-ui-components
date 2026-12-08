#!/usr/bin/env node
// Accessibility smoke test for the plain-HTML demo. Uses the system Chrome
// (set CHROME_PATH if it is not at /usr/bin/google-chrome) and axe-core.
//
//   npm run test:a11y
//
// Checks: WCAG 2.0/2.1/2.2 A+AA + best practices in light and dark mode,
// an open modal dialog, and 320 px reflow without horizontal page scroll.
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'

const require = createRequire(import.meta.url)
const axeSource = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8')
const chrome = process.env.CHROME_PATH || '/usr/bin/google-chrome'
const demo = pathToFileURL(join(process.cwd(), 'examples/kitchen-sink.html')).href

const AXE_OPTIONS = {
  runOnly: {
    type: 'tag',
    values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
  }
}

const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu']
})

let failed = false
const summary = []

async function audit(page, label, context = 'document') {
  const result = await page.evaluate(
    async ({ options, ctx }) => {
      const node = ctx === 'document' ? document : document.querySelector(ctx)
      return axe.run(node, options)
    },
    { options: AXE_OPTIONS, ctx: context }
  )

  if (result.violations.length) {
    failed = true
    console.error(`\n✖ ${label}: ${result.violations.length} violation(s)`)
    for (const violation of result.violations) {
      console.error(`  [${violation.impact}] ${violation.id}: ${violation.help}`)
      for (const node of violation.nodes.slice(0, 5)) {
        console.error(`    ${node.target.join(' ')}`)
        const details = [node.failureSummary, node.any?.[0]?.message].filter(Boolean).join(' — ')
        if (details) console.error(`    ${details.replace(/\n/g, '\n    ')}`)
      }
      if (violation.nodes.length > 5) console.error(`    … ${violation.nodes.length - 5} more node(s)`)
    }
  } else {
    console.log(`✔ ${label}: no violations (${result.passes.length} rules passed, ${result.incomplete.length} incomplete)`)
  }
  summary.push({ label, violations: result.violations.length, incomplete: result.incomplete.length })
  return result
}

try {
  const page = await browser.newPage()
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(demo, { waitUntil: 'load' })
  await page.addScriptTag({ content: axeSource })

  // Basic behavior: the delegated JS must have initialized the widgets.
  const state = await page.evaluate(() => ({
    closedPanels: [...document.querySelectorAll('[data-cui-accordion-panel]')].filter(
      (panel) => panel.getAttribute('aria-hidden') === 'true' && panel.hasAttribute('inert')
    ).length,
    selectedTabs: document.querySelectorAll('[role="tab"][aria-selected="true"]').length,
    toastRegions: document.querySelectorAll('[data-cui-toast-region]').length
  }))
  if (state.closedPanels !== 1 || state.selectedTabs !== 1 || state.toastRegions !== 2) {
    throw new Error(`Behavior init failed: ${JSON.stringify(state)}`)
  }

  await audit(page, 'Light mode')

  await page.evaluate(() => document.documentElement.setAttribute('data-cui-mode', 'dark'))
  // Let the 200 ms color transitions settle before measuring contrast.
  await new Promise((resolve) => setTimeout(resolve, 400))
  await audit(page, 'Dark mode')
  await page.evaluate(() => document.documentElement.removeAttribute('data-cui-mode'))
  await new Promise((resolve) => setTimeout(resolve, 400))

  // Open the native dialog: it must be modal, named and keep focus inside.
  await page.click('[data-cui-modal-open="demo-modal"]')
  const modal = await page.evaluate(() => {
    const dialog = document.getElementById('demo-modal')
    return {
      open: dialog.open,
      modal: dialog.matches(':modal'),
      focusedInside: dialog.contains(document.activeElement)
    }
  })
  if (!modal.open || !modal.modal || !modal.focusedInside) {
    throw new Error(`Modal failed: ${JSON.stringify(modal)}`)
  }
  await audit(page, 'Open dialog', '#demo-modal')

  await page.keyboard.press('Escape')
  const closed = await page.evaluate(() => !document.getElementById('demo-modal').open)
  if (!closed) throw new Error('Escape did not close the dialog')

  // Tabs: arrow keys move focus and selection together.
  await page.focus('#demo-tab-1')
  await page.keyboard.press('ArrowRight')
  const tab = await page.evaluate(() => ({
    selected: document.querySelector('[role="tab"][aria-selected="true"]').id,
    panelVisible: !document.getElementById('demo-panel-2').hidden
  }))
  if (tab.selected !== 'demo-tab-2' || !tab.panelVisible) {
    throw new Error(`Keyboard tabs failed: ${JSON.stringify(tab)}`)
  }

  // Toast: inserted into the existing live region.
  await page.evaluate(() => window.CivicUI.toast({ message: 'Test', variant: 'success', duration: 0 }))
  const toast = await page.evaluate(() => {
    const region = document.querySelector('[data-cui-toast-region="polite"]')
    return { count: region.querySelectorAll('.cui-toast').length, live: region.getAttribute('aria-live') }
  })
  if (toast.count !== 1 || toast.live !== 'polite') throw new Error(`Toast failed: ${JSON.stringify(toast)}`)

  // 320 px reflow (WCAG 1.4.10): no horizontal page scrolling.
  await page.setViewportSize({ width: 320, height: 800 })
  await new Promise((resolve) => setTimeout(resolve, 150))
  const reflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth
  }))
  if (reflow.scrollWidth > reflow.innerWidth + 1) {
    failed = true
    console.error(`\n✖ Reflow at 320px: page scrolls horizontally (${reflow.scrollWidth}px > ${reflow.innerWidth}px)`)
  } else {
    console.log('✔ Reflow at 320px: no horizontal page scroll')
  }

  console.log('\nSummary')
  for (const row of summary) console.log(`  ${row.label}: ${row.violations} violations, ${row.incomplete} incomplete`)
} finally {
  await browser.close()
}

if (failed) process.exit(1)
console.log('\nAll accessibility checks passed.')
