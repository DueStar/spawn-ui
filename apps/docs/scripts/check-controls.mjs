/** Docs redesign, Task 2: the top bar in a real browser (text step buttons, kept across pages, the browser's own Ctrl+= left alone, language link). node scripts/check-controls.mjs <dist> */
import { createRequire } from 'node:module'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync } from 'node:fs'
const dist = process.argv[2]
const { chromium } = createRequire(import.meta.url)(join(homedir(), 'Documents', 'spawn-promo', 'video', 'node_modules', 'playwright-core'))
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }
const srv = createServer((q, r) => { let f = join(dist, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/spawn-ui/, '')); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!existsSync(f)) { r.writeHead(404); r.end(); return } r.writeHead(200, { 'content-type': T[f.slice(f.lastIndexOf('.'))] ?? 'application/octet-stream' }); r.end(readFileSync(f)) }).listen(4398)
const b = await chromium.launch({ headless: true }).catch(() => chromium.launch({ headless: true, channel: 'msedge' }))
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
const errs = []; p.on('pageerror', e => errs.push(String(e)))
await p.goto('http://127.0.0.1:4398/spawn-ui/components/actions/button/', { waitUntil: 'networkidle' })
const cls = () => p.evaluate(() => document.documentElement.className)
const tui = () => p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--t-ui').trim())
const out = []
out.push(['start', await cls(), await tui()])
await p.getByRole('button', { name: '글자 크게' }).click(); out.push(['+ button', await cls(), await tui()])
await p.getByRole('button', { name: '글자 크게' }).click(); out.push(['+ x2', await cls(), await tui()])
await p.goto('http://127.0.0.1:4398/spawn-ui/tokens/color/', { waitUntil: 'networkidle' }); out.push(['next page', await cls(), await tui()])
await p.getByRole('button', { name: '글자 작게' }).click(); out.push(['− button', await cls(), await tui()])
await p.keyboard.press('Control+0'); out.push(['ctrl+0 (browser zoom, step stays)', await cls(), await tui()])
await p.getByRole('link', { name: 'EN' }).click(); await p.waitForLoadState('networkidle'); out.push(['EN', p.url()])
console.log(out.map(x => x.join(' | ')).join('\n')); console.log('errors:', errs.length ? errs : 'none')
await b.close(); srv.close()
