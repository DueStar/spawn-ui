/**
 * Screenshots of the built docs site (docs redesign): node scripts/shots.mjs [--out <dir>]
 * Serves dist/ under /spawn-ui/ on port 4399, shoots a few pages at 1440, 1100 and 390 wide.
 */
import { createServer } from 'node:http'
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const here = dirname(fileURLToPath(import.meta.url))
const dist = join(here, '..', 'dist')
const args = process.argv.slice(2)
const out = args.includes('--out') ? args[args.indexOf('--out') + 1] : join(here, '..', '..', '..', 'docs', 'shots', 'redesign')
const PW = process.env.PLAYWRIGHT_CORE ?? join(homedir(), 'Documents', 'spawn-promo', 'video', 'node_modules', 'playwright-core')
const { chromium } = createRequire(import.meta.url)(PW)
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2', '.wasm': 'application/wasm' }
const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/spawn-ui/, '')
  let f = join(dist, p)
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html')
  if (!existsSync(f)) { res.writeHead(404); res.end(); return }
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f))
}).listen(4399)
const pages = [['intro', '/spawn-ui/getting-started/introduction/'], ['button', '/spawn-ui/components/actions/button/'], ['color', '/spawn-ui/tokens/color/'], ['composer', '/spawn-ui/components/chat/composer/'], ['button-en', '/spawn-ui/en/components/actions/button/']]
const sizes = [[1440, 900], [1100, 720], [900, 720], [390, 844]]
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ headless: true }).catch(() => chromium.launch({ headless: true, channel: 'msedge' }))
const problems = []
for (const [name, url] of pages) for (const [w, h] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h } })
  await page.goto(`http://127.0.0.1:4399${url}`, { waitUntil: 'networkidle' })
  const sideways = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  if (sideways > 0) problems.push(`${name} ${w}: ${sideways}px sideways scroll`)
  await page.screenshot({ path: join(out, `${name}-${w}.png`) })
  await page.close()
}
await browser.close(); server.close()
console.log(problems.length ? problems.join('\n') : `ok: ${pages.length * sizes.length} shots → ${out}`)
process.exit(problems.length ? 1 : 0)
