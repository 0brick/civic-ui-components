export type ColorMode = 'light' | 'dark' | 'auto'

export interface ToastOptions {
  /** Body text. */
  message?: string
  /** Bold heading inside the toast. */
  title?: string
  /** `info` (default), `success`, `warning` or `danger`. */
  variant?: 'info' | 'success' | 'warning' | 'danger'
  /** Milliseconds until auto-dismiss. `0` keeps the toast open. Default 5000. */
  duration?: number
  /** Accessible name of the close button. */
  closeLabel?: string
}

export interface ToastHandle {
  dismiss(): void
}

/** Syncs initial ARIA state, installs delegated listeners once and creates the toast live regions. */
export function initCivicUI(root?: Document | Element): Document | Element

/** Opens a `<dialog class="cui-modal">` with `showModal()`. Accepts an id (with or without `#`) or the element. */
export function openModal(target: string | Element): HTMLDialogElement | null

/** Closes an open dialog. */
export function closeModal(target: string | Element): HTMLDialogElement | null

/** Renders a toast into the existing polite/assertive live region. */
export function toast(message: string, options?: ToastOptions): ToastHandle
export function toast(options: ToastOptions): ToastHandle

/** Sets `data-cui-mode` on `<html>` and dispatches `civicui:colormode`. */
export function setColorMode(mode: ColorMode): ColorMode

/** Returns the current mode; `light` when no attribute is set. */
export function getColorMode(): ColorMode

/** Switches between light and dark. */
export function toggleColorMode(): ColorMode
