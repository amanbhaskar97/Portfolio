export type TransitionKind = 'to-editor' | 'to-book' | 'turn-forward' | 'turn-back'

/**
 * Runs a page change inside a view transition. The matching animation is picked in
 * transitions.css by the data-transition attribute. Falls back to an instant change.
 */
export async function runTransition(kind: TransitionKind, update: () => void | Promise<void>) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !document.startViewTransition) {
    await update()
    return
  }

  const root = document.documentElement
  root.dataset.transition = kind
  const transition = document.startViewTransition(update)
  try {
    await transition.finished
  } finally {
    // A newer transition may have started and set its own value
    if (root.dataset.transition === kind) delete root.dataset.transition
  }
}
