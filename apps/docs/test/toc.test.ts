/** Docs redesign, Task 3: the header bar's 이 페이지 menu and 이전 / 다음 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { flatToc } from '../src/lib/toc'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const html = (p: string) => readFileSync(join(root, 'dist', p), 'utf8')

describe('flatToc', () => {
  it('the headings in order, h3 after its h2, without the page title', () => {
    const t = flatToc([{ depth: 2, slug: '_top', text: 'Overview', children: [] }, { depth: 2, slug: 'a', text: 'A', children: [{ depth: 3, slug: 'a1', text: 'A1', children: [] }] }, { depth: 2, slug: 'b', text: 'B', children: [] }])
    expect(t).toEqual([{ slug: 'a', text: 'A', depth: 2 }, { slug: 'a1', text: 'A1', depth: 3 }, { slug: 'b', text: 'B', depth: 2 }])
  })
})

describe('the built page bar and foot', () => {
  it('the bar holds the 이 페이지 menu button and 이전 / 다음 links', () => {
    const doc = html('components/actions/button/index.html')
    const bar = /class="dsx-bar"[\s\S]*?<\/div>\s*<\/div>/.exec(doc)?.[0] ?? doc
    expect(doc).toMatch(/aria-label="이 페이지"/)
    expect(doc).toMatch(/class="[^"]*dsx-bar__nav[^"]*"[^>]*aria-label="이전: /)
    expect(doc).toMatch(/class="[^"]*dsx-bar__nav[^"]*"[^>]*aria-label="다음: /)
    expect(bar.length).toBeGreaterThan(0)
  })
  it('the foot is spawn\'s quiet row of 이전 / 다음, not Starlight\'s pagination cards', () => {
    const doc = html('getting-started/introduction/index.html')
    expect(doc).toMatch(/class="dsx-foot"/)
    expect(doc).not.toMatch(/class="pagination-links/)
    expect(html('en/getting-started/introduction/index.html')).toMatch(/Next/)
  })
})
