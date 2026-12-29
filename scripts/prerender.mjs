// Writes each public page to its own HTML file after the normal build, so search
// engines and link previews get the full text, title and description straight away.
// Everything else (sign-in, dashboards, new articles) falls back to app.html.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { JSDOM } from 'jsdom'
import { loadEnv } from 'vite'

const dist = resolve('dist')
const template = readFileSync(`${dist}/index.html`, 'utf8')

// Some shared code reads localStorage, and the news text cleaner needs a document.
const { window } = new JSDOM('', { url: 'https://ardorio.co/' })
Object.assign(globalThis, { window, document: window.document, localStorage: window.localStorage })

const { VITE_API_URL } = { ...loadEnv('production', process.cwd()), ...process.env }
let news = []
try {
  const res = await fetch(`${VITE_API_URL}/news`, { signal: AbortSignal.timeout(15_000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  news = await res.json()
} catch (e) {
  console.warn(
    `[prerender] News unavailable (${e.message}). News pages will load it in the browser instead.`,
  )
}

const { lastChecked, paths, render } = await import(
  pathToFileURL(resolve('dist-ssr/prerender.js')).href
)

const HEAD_TAG = /<title>[\s\S]*?<\/title>|<meta [^>]*\/?>|<link rel="canonical"[^>]*\/?>/g
// Tags each page sets for itself. The template's copies would contradict them.
const PER_PAGE =
  /\s*(<title>[\s\S]*?<\/title>|<meta (name="description"|name="twitter:(card|title|description|image)"|property="og:(title|description|url|image|type|site_name|locale)")[^>]*>|<link rel="canonical"[^>]*>)/g
const bare = template.replace(PER_PAGE, '')
const inlineJson = (v) => JSON.stringify(v).replace(/</g, '\\u003c')

// Flat files (services.html, not services/index.html) so Netlify serves each address
// without adding a trailing slash, matching the canonical links.
function write(path, html) {
  const file = path === '/' ? `${dist}/index.html` : `${dist}${path}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

// The fallback keeps a title but no canonical: it serves many addresses.
writeFileSync(
  `${dist}/app.html`,
  template
    .replace(/\s*<link rel="canonical"[^>]*>/, '')
    .replace(/\s*<meta property="og:url"[^>]*>/, ''),
)

const all = [...paths, ...news.map((n) => `/newsroom/${n.slug}`)]
for (const path of all) {
  const usesNews = path.startsWith('/newsroom')
  globalThis.__ARDORIO_NEWS__ = usesNews && news.length ? news : undefined
  const html = render(path)
  // React puts a page's title and meta tags first; they belong in <head>.
  const start = html.search(/<(?!title|meta|link|\/title)/)
  const tags = html.slice(0, start).match(HEAD_TAG) ?? []
  if (!tags.some((t) => t.startsWith('<title>')) || !tags.some((t) => t.includes('canonical')))
    throw new Error(`[prerender] ${path} has no title or canonical`)
  if (!/<h1[\s>]/.test(html)) throw new Error(`[prerender] ${path} has no heading`)
  const data = globalThis.__ARDORIO_NEWS__
    ? `<script>window.__ARDORIO_NEWS__=${inlineJson(news)}</script>`
    : ''
  write(
    path,
    bare
      .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${html.slice(start)}</div>${data}`),
  )
}

// Dates are only given where we know them: guides and news.
const newsDates = new Map(
  news.map((n) => [`/newsroom/${n.slug}`, (n.updatedAt || n.date).slice(0, 10)]),
)
const url = (p) => {
  const changed = lastChecked(p) ?? newsDates.get(p)
  return `  <url>\n    <loc>https://ardorio.co${p}</loc>${changed ? `\n    <lastmod>${changed}</lastmod>` : ''}\n  </url>`
}
writeFileSync(
  `${dist}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map(url).join('\n')}\n</urlset>\n`,
)
console.log(`[prerender] Wrote ${all.length} pages.`)
