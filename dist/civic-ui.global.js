/*! Civic UI Components — classic script build (auto-initializes) */
(function () {
/* ==========================================================================
   Civic UI Components — behavior layer
   ~4 kB, no dependencies. Native elements do the heavy lifting:
   <dialog> for modals (top layer, inert background, Escape, focus return),
   real <button>/<input> for state, and delegated listeners so markup added
   later keeps working. Call initCivicUI() once.

   This file ends with one `export { … }` block only: the build script turns
   it into the classic-script build.
   ========================================================================== */

const ACCORDION_SELECTOR = '[data-cui-accordion]'
const TAB_SELECTOR = '[data-cui-tabs]'
const DROPDOWN_SELECTOR = '[data-cui-dropdown]'
const TOOLTIP_SELECTOR = '[data-cui-tooltip]'
const MODAL_SELECTOR = 'dialog.cui-modal'
const TOAST_CONTAINER_SELECTOR = '[data-cui-toast-container]'
const COLOR_MODES = ['light', 'dark', 'auto']

let installed = false
let toastContainer = null

function initCivicUI(root = document) {
  syncAccordions(root)
  syncTabs(root)
  syncColorToggles(root)
  ensureToastContainer()
  installListeners()
  return root
}

function installListeners() {
  if (installed || typeof document === 'undefined') return
  installed = true

  document.addEventListener('click', onClick)
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerout', onPointerOut)
  document.addEventListener('focusout', onFocusOut)
}

function isElement(value) {
  return value && value.nodeType === 1
}

function onClick(event) {
  const target = event.target
  if (!isElement(target)) return

  // Modal triggers
  const openTrigger = target.closest('[data-cui-modal-open]')
  if (openTrigger) {
    openModal(openTrigger.getAttribute('data-cui-modal-open'))
    return
  }
  const closeTrigger = target.closest('[data-cui-modal-close]')
  if (closeTrigger) {
    closeModal(closeTrigger.closest(MODAL_SELECTOR))
    return
  }
  // Click on the backdrop area of a modal dialog (not on its content).
  if (target.matches(MODAL_SELECTOR + '[open]') && !target.hasAttribute('data-cui-modal-static')) {
    target.close()
    return
  }

  // Accordion
  const accordionTrigger = target.closest('[data-cui-accordion-trigger]')
  if (accordionTrigger && accordionTrigger.closest(ACCORDION_SELECTOR)) {
    toggleAccordion(accordionTrigger)
    return
  }

  // Tabs
  const tab = target.closest('[role="tab"]')
  if (tab && tab.closest(TAB_SELECTOR)) {
    if (!tab.disabled) selectTab(tab, false)
    return
  }

  // Dropdown trigger
  const dropdownTrigger = target.closest('.cui-dropdown__trigger, [data-cui-dropdown-trigger]')
  if (dropdownTrigger) {
    const dropdown = dropdownTrigger.closest(DROPDOWN_SELECTOR)
    if (dropdown) {
      toggleDropdown(dropdown, dropdownTrigger)
      return
    }
  }

  // Choosing an item closes the dropdown.
  const menuItem = target.closest('a, button')
  if (menuItem && menuItem.closest('.cui-dropdown__menu')) {
    const dropdown = menuItem.closest(DROPDOWN_SELECTOR)
    if (dropdown) closeDropdown(dropdown, false)
    return
  }

  // Every other open dropdown closes on an outside click.
  document.querySelectorAll(DROPDOWN_SELECTOR).forEach((dropdown) => {
    if (!dropdown.contains(target)) closeDropdown(dropdown, false)
  })

  // Color mode toggle
  const colorToggle = target.closest('[data-cui-color-mode-toggle]')
  if (colorToggle) {
    toggleColorMode()
    syncColorToggles(document)
  }
}

function onKeydown(event) {
  const target = event.target
  if (!isElement(target)) return

  if (event.key === 'Escape') {
    // Dismiss the hovered or focused tooltip, also when focus is elsewhere
    // (hover alone does not move focus).
    const visibleTooltips = Array.from(document.querySelectorAll(TOOLTIP_SELECTOR)).filter((wrapper) =>
      wrapper.matches(':hover, :focus-within')
    )
    if (visibleTooltips.length) {
      visibleTooltips.forEach((wrapper) => wrapper.setAttribute('data-cui-tooltip-dismissed', ''))
      // Peel one layer at a time: do not also close an enclosing dialog.
      event.preventDefault()
      event.stopPropagation()
      return
    }

    const dropdown = target.closest(DROPDOWN_SELECTOR)
    if (dropdown) {
      const trigger = dropdown.querySelector('.cui-dropdown__trigger, [data-cui-dropdown-trigger]')
      closeDropdown(dropdown, true)
      if (trigger) trigger.focus()
      event.preventDefault()
      return
    }
  }

  // Tabs: Left/Right/Up/Down/Home/End, automatic activation.
  const tab = target.closest('[role="tab"]')
  if (!tab || !tab.closest(TAB_SELECTOR)) return
  const tabs = Array.from(tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')).filter((item) => !item.disabled)
  if (!tabs.length) return
  const current = tabs.indexOf(tab)
  let next = null

  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (current + 1) % tabs.length
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (current - 1 + tabs.length) % tabs.length
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = tabs.length - 1
  if (next === null) return

  event.preventDefault()
  selectTab(tabs[next], true)
}

function onPointerOut(event) {
  if (!isElement(event.target)) return
  const wrapper = event.target.closest(TOOLTIP_SELECTOR)
  if (!wrapper || wrapper.contains(event.relatedTarget)) return
  wrapper.removeAttribute('data-cui-tooltip-dismissed')
}

function onFocusOut(event) {
  if (!isElement(event.target)) return
  const wrapper = event.target.closest(TOOLTIP_SELECTOR)
  if (!wrapper || wrapper.contains(event.relatedTarget)) return
  wrapper.removeAttribute('data-cui-tooltip-dismissed')
}

/* ---- Accordion ---- */

function syncAccordions(root) {
  root.querySelectorAll(ACCORDION_SELECTOR + ' [data-cui-accordion-trigger]').forEach((trigger) => {
    setAccordionPanel(trigger, trigger.getAttribute('aria-expanded') === 'true')
  })
}

function toggleAccordion(trigger) {
  const accordion = trigger.closest(ACCORDION_SELECTOR)
  const open = trigger.getAttribute('aria-expanded') !== 'true'
  if (open && !accordion.hasAttribute('data-cui-accordion-multiple')) {
    accordion.querySelectorAll('[data-cui-accordion-trigger]').forEach((other) => {
      if (other !== trigger) setAccordionPanel(other, false)
    })
  }
  setAccordionPanel(trigger, open)
}

function setAccordionPanel(trigger, open) {
  trigger.setAttribute('aria-expanded', String(open))
  const panel = document.getElementById(trigger.getAttribute('aria-controls'))
  if (!panel) return
  panel.classList.toggle('cui-accordion-item__panel--open', open)
  panel.toggleAttribute('inert', !open)
  panel.setAttribute('aria-hidden', String(!open))
}

/* ---- Tabs ---- */

function syncTabs(root) {
  root.querySelectorAll(TAB_SELECTOR + ' [role="tablist"]').forEach((list) => {
    const tabs = Array.from(list.querySelectorAll('[role="tab"]'))
    if (!tabs.length) return
    const selected = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0]
    selectTab(selected, false)
  })
}

function selectTab(tab, focus) {
  const list = tab.closest('[role="tablist"]')
  if (!list) return
  list.querySelectorAll('[role="tab"]').forEach((item) => {
    const selected = item === tab
    item.setAttribute('aria-selected', String(selected))
    item.tabIndex = selected ? 0 : -1
    const panel = document.getElementById(item.getAttribute('aria-controls'))
    if (panel) panel.hidden = !selected
  })
  if (focus) tab.focus()
}

/* ---- Dropdown ---- */

function toggleDropdown(dropdown, trigger) {
  const menu = getDropdownMenu(dropdown, trigger)
  if (!menu) return
  const open = trigger.getAttribute('aria-expanded') !== 'true'
  if (open) {
    document.querySelectorAll(DROPDOWN_SELECTOR).forEach((other) => {
      if (other !== dropdown) closeDropdown(other, false)
    })
  }
  trigger.setAttribute('aria-expanded', String(open))
  menu.hidden = !open
}

function closeDropdown(dropdown, returnFocus) {
  const trigger = dropdown.querySelector('.cui-dropdown__trigger, [data-cui-dropdown-trigger]')
  const menu = getDropdownMenu(dropdown, trigger)
  if (!menu) return
  const wasOpen = !menu.hidden
  menu.hidden = true
  if (trigger) {
    trigger.setAttribute('aria-expanded', 'false')
    if (returnFocus && wasOpen) trigger.focus()
  }
}

function getDropdownMenu(dropdown, trigger) {
  const id = trigger && trigger.getAttribute('aria-controls')
  if (id) return document.getElementById(id)
  return dropdown.querySelector('.cui-dropdown__menu')
}

/* ---- Modal (native <dialog>) ---- */

function openModal(target) {
  const dialog = resolveDialog(target)
  if (!dialog) return null
  if (typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal()
  return dialog
}

function closeModal(target) {
  const dialog = resolveDialog(target)
  if (!dialog) return null
  if (dialog.open) dialog.close()
  return dialog
}

function resolveDialog(target) {
  if (typeof target === 'string' && target.trim()) {
    const id = target.trim().replace(/^#/, '')
    return document.getElementById(id)
  }
  if (isElement(target)) return target.closest(MODAL_SELECTOR) || (target.matches(MODAL_SELECTOR) ? target : null)
  return null
}

/* ---- Toasts ---- */

function ensureToastContainer() {
  if (typeof document === 'undefined') return null
  if (toastContainer && document.body.contains(toastContainer)) {
    ensureToastRegions(toastContainer)
    return toastContainer
  }
  toastContainer = document.querySelector(TOAST_CONTAINER_SELECTOR)
  if (toastContainer) {
    ensureToastRegions(toastContainer)
    return toastContainer
  }

  toastContainer = document.createElement('div')
  toastContainer.className = 'cui-toast-container cui-toast-container--top-right'
  toastContainer.setAttribute('data-cui-toast-container', '')
  ensureToastRegions(toastContainer)
  document.body.appendChild(toastContainer)
  return toastContainer
}

function ensureToastRegions(container) {
  for (const kind of ['assertive', 'polite']) {
    if (container.querySelector('[data-cui-toast-region="' + kind + '"]')) continue
    const region = document.createElement('div')
    region.className = 'cui-toast-region'
    region.setAttribute('aria-live', kind)
    region.setAttribute('data-cui-toast-region', kind)
    container.appendChild(region)
  }
}

/**
 * toast('Saved') or toast({ message, title, variant, duration, closeLabel })
 * variant: info | success | warning | danger. duration: ms, 0 = persistent.
 * Returns { dismiss } so a caller can close it early.
 */
function toast(message, options) {
  const config = typeof message === 'string' ? { message, ...(options || {}) } : { ...(message || {}) }
  const variant = config.variant || 'info'
  const urgent = variant === 'warning' || variant === 'danger'
  const container = ensureToastContainer()
  if (!container) return { dismiss() {} }

  const region = container.querySelector('[data-cui-toast-region="' + (urgent ? 'assertive' : 'polite') + '"]')
  const element = document.createElement('div')
  element.className = 'cui-toast cui-toast--' + variant

  const body = document.createElement('div')
  body.className = 'cui-toast__body'
  if (config.title) {
    const title = document.createElement('p')
    title.className = 'cui-toast__title'
    title.textContent = config.title
    body.appendChild(title)
  }
  const text = document.createElement('div')
  text.className = 'cui-toast__text'
  text.textContent = config.message || ''
  body.appendChild(text)
  element.appendChild(body)

  const close = document.createElement('button')
  close.type = 'button'
  close.className = 'cui-close'
  close.setAttribute('aria-label', config.closeLabel || 'Dismiss notification')
  const glyph = document.createElement('span')
  glyph.setAttribute('aria-hidden', 'true')
  glyph.textContent = '\u00d7'
  glyph.style.fontSize = '1.8rem'
  glyph.style.lineHeight = '1'
  close.appendChild(glyph)
  element.appendChild(close)

  let timer = null
  const duration = config.duration === undefined ? 5000 : config.duration
  const dismiss = () => {
    if (timer) clearTimeout(timer)
    element.remove()
  }
  const start = () => {
    if (!duration) return
    if (timer) clearTimeout(timer)
    timer = setTimeout(dismiss, duration)
  }
  const pause = () => {
    if (timer) clearTimeout(timer)
  }

  close.addEventListener('click', dismiss)
  element.addEventListener('mouseenter', pause)
  element.addEventListener('mouseleave', start)
  element.addEventListener('focusin', pause)
  element.addEventListener('focusout', start)

  region.appendChild(element)
  start()
  return { dismiss }
}

/* ---- Color mode ---- */

function setColorMode(mode) {
  if (!COLOR_MODES.includes(mode)) throw new Error('Civic UI: color mode must be "light", "dark" or "auto"')
  const root = document.documentElement
  if (mode === 'light') root.removeAttribute('data-cui-mode')
  else root.setAttribute('data-cui-mode', mode)
  syncColorToggles(document)
  document.dispatchEvent(new CustomEvent('civicui:colormode', { detail: { mode } }))
  return mode
}

function getColorMode() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.getAttribute('data-cui-mode') || 'light'
}

function toggleColorMode() {
  return setColorMode(getColorMode() === 'dark' ? 'light' : 'dark')
}

function syncColorToggles(root) {
  const pressed = String(getColorMode() === 'dark')
  root.querySelectorAll('[data-cui-color-mode-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', pressed)
  })
}


  function autoInit() {
    initCivicUI(document)
  }
  window.CivicUI = { initCivicUI, openModal, closeModal, toast, setColorMode, getColorMode, toggleColorMode }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoInit)
  else autoInit()
})()
