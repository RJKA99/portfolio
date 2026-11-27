// Build step after `vite build` and the SSR build of src/entry-server.tsx:
// renders the page to HTML and writes it into dist/index.html, so the content
// is in the HTML without JavaScript. The client then hydrates it (src/main.tsx).
import { readFile, writeFile, rm, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const ssrDir = fileURLToPath(new URL('../dist-ssr/', import.meta.url))

const { render } = await import(new URL('entry-server.js', 'file://' + ssrDir).href)

const page = dist + 'index.html'
const template = await readFile(page, 'utf8')
const marker = '<!--app-html-->'
if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`)

// Preload the two fonts the first screen needs (hero name and body text).
const assets = await readdir(dist + 'assets')
const preloads = ['space-grotesk-latin-700-normal', 'inter-latin-400-normal']
  .map((name) => assets.find((f) => f.startsWith(name + '-') && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ')

const html = render()
await writeFile(page, template.replace(marker, () => html).replace('<!--font-preload-->', () => preloads))
await rm(ssrDir, { recursive: true, force: true })
console.log(`prerender: wrote dist/index.html (${html.length} chars of app HTML)`)
