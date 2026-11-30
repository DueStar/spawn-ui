/** The docs site's text step, as spawn's (src/textSize.ts there): 80–130 %, one ts-N class on the root, Ctrl/⌘ = - 0 */
export const STEPS = [80, 90, 100, 110, 120, 130] as const
export const STORE_KEY = 'spawn-ui-docs-text'

type Store = { getItem(k: string): string | null; setItem?(k: string, v: string): void }
type Root = { classList: { add(c: string): void; remove(...c: string[]): void } }

export function readStep(store: Store): number {
  try {
    const v = Number(store.getItem(STORE_KEY))
    return (STEPS as readonly number[]).includes(v) ? v : 100
  } catch { return 100 }
}

export function applyStep(root: Root, step: number, store?: Store): void {
  root.classList.remove(...STEPS.map(s => `ts-${s}`))
  if (step !== 100) root.classList.add(`ts-${step}`)
  try { store?.setItem?.(STORE_KEY, String(step)) } catch { /* private window: the step lasts this page */ }
}

/** The step a key asks for, or null when it is not a text-step key */
export function keyStep(e: { key: string; ctrlKey: boolean; metaKey: boolean; altKey: boolean }, step: number): number | null {
  if (!(e.ctrlKey || e.metaKey) || e.altKey) return null
  const i = (STEPS as readonly number[]).indexOf(step)
  if (e.key === '=' || e.key === '+') return STEPS[Math.min(STEPS.length - 1, i + 1)]
  if (e.key === '-' || e.key === '_') return STEPS[Math.max(0, i - 1)]
  if (e.key === '0') return 100
  return null
}
