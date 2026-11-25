/** Docs redesign, Task 4: the narrow menu (open, Esc closes, focus back on its button). node scripts/check-narrow.mjs <dist> <png> */
import { createRequire } from 'node:module'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync } from 'node:fs'
const dist = process.argv[2], out = process.argv[3]
const { chromium } = createRequire(import.meta.url)(join(homedir(), 'Documents', 'spawn-promo', 'video', 'node_modules', 'playwright-core'))
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }
const srv = createServer((q, r) => { let f = join(dist, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/spawn-ui/, '')); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!existsSync(f)) { r.writeHead(404); r.end(); return } r.writeHead(200, { 'content-type': T[f.slice(f.lastIndexOf('.'))] ?? 'application/octet-stream' }); r.end(readFileSync(f)) }).listen(4398)
const b = await chromium.launch({ headless: true }).catch(() => chromium.launch({ headless: true, channel: 'msedge' }))
const p = await b.newPage({ viewport: { width: 390, height: 844 } })
await p.goto('http://127.0.0.1:4398/spawn-ui/components/actions/button/', { waitUntil: 'networkidle' })
await p.locator('.sl-menu-button').click(); await p.waitForTimeout(400)
await p.screenshot({ path: out })
const cur = await p.evaluate(() => { const r = document.querySelector('.dsx-side a[aria-current="page"]')?.getBoundingClientRect(); return r && [Math.round(r.top), innerHeight] })
await p.keyboard.press('Escape'); await p.waitForTimeout(200)
const open = await p.evaluate(() => !!document.querySelector(':popover-open'))
const focus = await p.evaluate(() => document.activeElement?.className)
console.log('current row at', cur, '| open after Esc:', open, '| focus:', focus)
await b.close(); srv.close()
