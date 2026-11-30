/**
 * Every icon from its own module (@phosphor-icons/react/dist/csr/<Name>), never the package's index: the index
 * loads all 3000+ icons, which a test in spawn paid for on every import of a chat part (a 1 s test took 15 s+).
 * A build shakes them off either way; a test cannot.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const SRC = join(dirname(fileURLToPath(import.meta.url)), '..', 'src')
const files = (d: string): string[] => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(f) ? [p] : [] })

describe('icon imports', () => {
  it('no value import from the icon package\'s index (types only)', () => {
    const bad = files(SRC).filter(f => /^import (?!type )[^\n]*from '@phosphor-icons\/react'/m.test(readFileSync(f, 'utf8')))
    expect(bad).toEqual([])
  })
})
