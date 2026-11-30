/** Docs redesign, Task 1: the site's frame is spawn's window (run after `npm run build`) */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { sections } from '../src/lib/nav'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const html = (p: string) => readFileSync(join(root, 'dist', p), 'utf8')
const css = readFileSync(join(root, 'src', 'styles', 'site.css'), 'utf8')
const tag = (doc: string, re: RegExp) => [...doc.matchAll(re)].map(m => m[0])

describe('sections (the top-level sidebar groups become the top bar\'s tabs)', () => {
  const link = (label: string, href: string, isCurrent = false) => ({ type: 'link' as const, label, href, isCurrent, attrs: {}, badge: undefined })
  const group = (label: string, entries: any[]) => ({ type: 'group' as const, label, entries, collapsed: false, badge: undefined })
  const sb = [
    group('시작하기', [link('소개', '/a/')]),
    group('컴포넌트', [link('전체', '/c/'), group('동작', [link('버튼', '/c/b/', true)])]),
  ]
  it('one tab per group, its first link the tab\'s link, the one holding the current page current', () => {
    const s = sections(sb as any)
    expect(s.map(x => [x.label, x.href, x.current])).toEqual([['시작하기', '/a/', false], ['컴포넌트', '/c/', true]])
    expect(s[1].entries).toHaveLength(2)
  })
})

describe('the built frame', () => {
  for (const [page, tabs, current] of [
    ['components/actions/button/index.html', ['시작하기', '토큰', '컴포넌트', '릴리스'], '컴포넌트'],
    ['en/tokens/color/index.html', ['Getting Started', 'Tokens', 'Components', 'Releases'], 'Tokens'],
  ] as const) {
    it(`${page}: the top bar's four tabs, the current one marked`, () => {
      const doc = html(page)
      const head = /<div class="dsx-head"[\s\S]*?<\/nav>/.exec(doc)?.[0] ?? ''
      expect(head, 'div.dsx-head').not.toBe('')
      const links = tag(head, /<a [^>]*class="dsx-tab[^"]*"[^>]*>[\s\S]*?<\/a>/g)
      expect(links.map(a => a.replace(/<[^>]+>/g, '').trim())).toEqual([...tabs])
      const cur = links.filter(a => a.includes('aria-current="true"'))
      expect(cur).toHaveLength(1)
      expect(cur[0]).toContain(current)
    })
    it(`${page}: the left panel lists only the current section; the current page's row is marked`, () => {
      const doc = html(page)
      const side = /<div[^>]*class="dsx-side"[\s\S]*?<\/nav>/.exec(doc)?.[0] ?? ''
      expect(side, '.dsx-side').not.toBe('')
      for (const other of tabs.filter(t => t !== current)) expect(side, other).not.toContain(`>${other}<`)
      expect(tag(side, /<a [^>]*aria-current="page"/g)).toHaveLength(1)
    })
    it(`${page}: the page header holds the title and its path in mono; the content sits in the reading column`, () => {
      const doc = html(page)
      expect(doc).toMatch(/class="dsx-bar"[\s\S]*?<h1[^>]*>/)
      expect(doc).toMatch(/class="dsx-bar__path"/)
      expect(doc).toMatch(/class="dsx-read"/)
      expect(doc).not.toContain('class="right-sidebar')
    })
  }
})

describe('the frame\'s measures are spawn\'s', () => {
  it('head 44 (--head-h), side 300 (--side-w), bar 40 (--sess-bar-h), read 840 (--read-w)', () => {
    expect(css).toMatch(/--sl-nav-height:\s*var\(--head-h\)/)
    expect(css).toMatch(/--sl-sidebar-width:\s*var\(--side-w\)/)
    expect(css).toMatch(/\.dsx-bar\s*\{[^}]*height:\s*var\(--sess-bar-h\)/)
    expect(css).toMatch(/\.dsx-read\s*\{[^}]*max-width:\s*var\(--read-w\)/)
  })
  it('no Starlight palette left: the --sl colours only point at spawn tokens', () => {
    for (const m of css.matchAll(/(--sl-color-[\w-]+)\s*:\s*([^;]+);/g)) expect(m[2].trim(), m[1]).toMatch(/^var\(--[\w-]+\)$/)
  })
})

describe('every link in the frame leads somewhere (both languages)', () => {
  it('tabs, panel rows, the bar\'s 이전 / 다음, the foot and the language links of every page resolve to a built page', async () => {
    const { readdirSync, existsSync } = await import('node:fs')
    const dist = join(root, 'dist')
    const files = (readdirSync(dist, { recursive: true }) as string[]).map(String).filter(f => f.endsWith('index.html'))
    const bad = new Set<string>()
    for (const f of files) {
      const doc = readFileSync(join(dist, f), 'utf8')
      const frame = [/<div class="dsx-head"[\s\S]*?<\/nav>[\s\S]*?GitHub/, /<div class="dsx-side"[\s\S]*?<\/nav>/, /<div class="dsx-bar"[\s\S]*?<\/span>\s*<\/div>/, /<footer class="dsx-foot"[\s\S]*?<\/footer>/].map(r => r.exec(doc)?.[0] ?? '').join('')
      for (const [, href] of frame.matchAll(/href="(\/spawn-ui\/[^"#?]*)"/g)) {
        const p = join(dist, href.replace(/^\/spawn-ui\//, ''), href.endsWith('/') ? 'index.html' : '')
        if (!existsSync(p)) bad.add(`${f} → ${href}`)
      }
    }
    expect(files.length).toBeGreaterThan(150) // 176 at the redesign: every page in both languages
    expect([...bad]).toEqual([])
  })
})

describe('review fixes', () => {
  const btn = () => html('components/actions/button/index.html')
  it('a preview keeps its own stacking (a demo at z-index 50 stays under the bars)', () => {
    expect(css).toMatch(/\.dsp-preview\s*\{[^}]*isolation:\s*isolate/)
  })
  it('between 50rem and 1240px the search folds to its icon and, under 1000px, the tabs to theirs (nothing under the search)', () => {
    expect(css).toMatch(/@media \(max-width: 1240px\)[^{]*\{[^@]*\.dsx-search button\[data-open-modal\] > :not\(svg\)\s*\{\s*display:\s*none/)
    expect(css).toMatch(/@media \(max-width: 1000px\)[^{]*\{[^@]*\.dsx-tab__label/)
  })
  it('the browser\'s own zoom keys stay the browser\'s: no Ctrl/⌘ = - 0 handler on the page', () => {
    const src = readFileSync(join(root, 'src', 'components', 'TopControls.tsx'), 'utf8')
    expect(src).not.toMatch(/keydown/)
  })
  it('one banner landmark: the top bar is a div inside Starlight\'s header', () => {
    expect(btn()).not.toMatch(/<header[^>]*class="dsx-head"/)
    expect(btn()).toMatch(/<div class="dsx-head"/)
  })
  it('a section tab says aria-current="true", not "page"', () => {
    const head = /<div class="dsx-head"[\s\S]*?<\/nav>/.exec(btn())?.[0] ?? ''
    expect(head).toMatch(/class="dsx-tab dsx-tab--on"[^>]*aria-current="true"/)
    expect(head).not.toMatch(/aria-current="page"/)
  })
  it('the panel\'s group heads are not headings (the page outline starts at the page\'s h1)', () => {
    const side = /<div class="dsx-side"[\s\S]*?<\/nav>/.exec(btn())?.[0] ?? ''
    expect(side).not.toMatch(/<h[1-6]/)
    expect(side).toMatch(/role="group" aria-labelledby=/)
  })
  it('search skips the path line', () => {
    expect(btn()).toMatch(/class="dsx-bar__path" data-pagefind-ignore/)
  })
  it('no empty foot on pages without 이전 / 다음; 404\'s language links go to each home', () => {
    expect(html('index.html')).not.toMatch(/class="dsx-foot"/)
    const nf = html('404.html')
    expect(nf).not.toMatch(/href="\/spawn-ui\/en\/404\/"/)
    expect(nf).toMatch(/href="\/spawn-ui\/en\/"/)
  })
})
