/** Docs redesign, Task 2: the site's text step, as spawn's (80–130 %, Ctrl/⌘ = - 0, remembered) */
import { describe, expect, it } from 'vitest'
import { STEPS, applyStep, keyStep, readStep, STORE_KEY } from '../src/lib/textStep'

const store = (v?: string) => { const m = new Map<string, string>(v ? [[STORE_KEY, v]] : []); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, x: string) => void m.set(k, x), m } }

describe('the text step', () => {
  it('80 to 130 by 10, 100 the default; a stored step is read, anything else is 100', () => {
    expect(STEPS).toEqual([80, 90, 100, 110, 120, 130])
    expect(readStep(store())).toBe(100)
    expect(readStep(store('120'))).toBe(120)
    expect(readStep(store('115'))).toBe(100)
    expect(readStep({ getItem: () => { throw new Error('blocked') } })).toBe(100)
  })
  it('applied as spawn applies it: one ts-N class on the root (none at 100), remembered', () => {
    const cls = new Set<string>(['ts-90', 'other'])
    const root = { classList: { add: (c: string) => void cls.add(c), remove: (...c: string[]) => c.forEach(x => cls.delete(x)) } }
    const s = store()
    applyStep(root, 120, s)
    expect([...cls].sort()).toEqual(['other', 'ts-120'])
    expect(s.m.get(STORE_KEY)).toBe('120')
    applyStep(root, 100, s)
    expect([...cls]).toEqual(['other'])
  })
  it('Ctrl or ⌘ with = / + one up, - one down, 0 back to 100; at the ends it stays; other keys nothing', () => {
    const k = (key: string, mod: Partial<{ ctrlKey: boolean; metaKey: boolean; altKey: boolean }> = { ctrlKey: true }) => ({ key, ctrlKey: false, metaKey: false, altKey: false, ...mod })
    expect(keyStep(k('='), 100)).toBe(110)
    expect(keyStep(k('+'), 100)).toBe(110)
    expect(keyStep(k('-'), 100)).toBe(90)
    expect(keyStep(k('0'), 120)).toBe(100)
    expect(keyStep(k('=', { metaKey: true }), 100)).toBe(110)
    expect(keyStep(k('='), 130)).toBe(130)
    expect(keyStep(k('-'), 80)).toBe(80)
    expect(keyStep(k('=', {}), 100)).toBeNull()
    expect(keyStep(k('=', { ctrlKey: true, altKey: true }), 100)).toBeNull()
    expect(keyStep(k('a'), 100)).toBeNull()
  })
})
