/** Docs redesign, Task 3: 이 페이지 menu (moves to the heading, focus there), 다음, Ctrl+K search. node scripts/check-toc.mjs <dist> <png> */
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
await p.getByRole('button', { name: '이 페이지' }).click()
const items = await p.getByRole('menuitemradio').allTextContents().catch(() => [])
const items2 = items.length ? items : await p.locator('.sp-menu__item').allTextContents()
console.log('menu:', items2.join(' / '))
await p.locator('.sp-menu__item').nth(1).click()
await p.waitForTimeout(500)
console.log('hash:', new URL(p.url()).hash, 'focus:', await p.evaluate(() => document.activeElement?.id))
await p.screenshot({ path: process.argv[3] })
await p.getByRole('link', { name: /^다음: / }).click(); await p.waitForLoadState('networkidle'); console.log('next →', p.url())
await p.keyboard.press('Control+k').catch(() => {}); await p.waitForTimeout(400)
console.log('search open:', await p.evaluate(() => !!document.querySelector('dialog[open]')))
console.log('errors:', errs.length ? errs : 'none')
await b.close(); srv.close()
