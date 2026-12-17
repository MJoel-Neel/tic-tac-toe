// Post-traitement du build : pages HTML pré-rendues par route, sitemap, robots.txt, service worker.
// Usage : lancé automatiquement par `npm run build`. Variable optionnelle : SITE_URL (voir .env.example).
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const env = loadEnv('production', root, '')
const site = (process.env.SITE_URL || env.SITE_URL || '').replace(/\/+$/, '')
const fr = JSON.parse(await readFile(join(root, 'src/i18n/fr.json'), 'utf8'))

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`

const pages = [
  {
    path: '/',
    file: 'index.html',
    seo: fr.seo.home,
    body: `<main><h1>${esc(fr.home.title)}</h1><p>${esc(fr.home.lead)}</p><p><a href="/game">${esc(fr.home.play)}</a> · <a href="/guide">${esc(fr.home.guide)}</a></p></main>`,
    ld: () => ({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: fr.app.name,
      description: fr.seo.home.description,
      applicationCategory: 'GameApplication',
      operatingSystem: 'Any',
      inLanguage: ['fr', 'en'],
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      ...(site ? { url: `${site}/` } : {}),
    }),
  },
  {
    path: '/game',
    file: 'game/index.html',
    seo: fr.seo.game,
    body: `<main><h1>${esc(fr.game.title)}</h1><p>${esc(fr.seo.game.description)}</p></main>`,
  },
  {
    path: '/guide',
    file: 'guide/index.html',
    seo: fr.seo.guide,
    body: `<main><h1>${esc(fr.guide.title)}</h1><p>${esc(fr.guide.lead)}</p></main>`,
    ld: () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: fr.guide.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    }),
  },
  {
    path: null,
    file: '404.html',
    seo: fr.seo.notFound,
    noindex: true,
    body: `<main><h1>${esc(fr.notFound.title)}</h1><p>${esc(fr.notFound.text)}</p><p><a href="/">${esc(fr.notFound.back)}</a></p></main>`,
  },
]

const template = await readFile(join(dist, 'index.html'), 'utf8')

function render(page) {
  const url = page.path !== null && site ? `${site}${page.path === '/' ? '/' : page.path}` : null
  const meta = [
    `<title>${esc(page.seo.title)}</title>`,
    `<meta name="description" content="${esc(page.seo.description)}" />`,
    page.noindex ? '<meta name="robots" content="noindex" />' : '',
    url ? `<link rel="canonical" href="${url}" />` : '',
    url ? `<meta property="og:url" content="${url}" />` : '',
    site && !page.noindex ? `<meta property="og:image" content="${site}/og-image.png" />` : '',
    site && !page.noindex ? `<meta name="twitter:image" content="${site}/og-image.png" />` : '',
    page.ld ? jsonLd(page.ld()) : '',
  ]
    .filter(Boolean)
    .join('\n    ')

  return template
    .replace(/<!--@page-meta-->[\s\S]*?<!--@\/page-meta-->/, meta)
    .replace(/(property="og:title" content=")[^"]*/, `$1${esc(page.seo.title)}`)
    .replace(/(property="og:description" content=")[^"]*/, `$1${esc(page.seo.description)}`)
    .replace(/(name="twitter:title" content=")[^"]*/, `$1${esc(page.seo.title)}`)
    .replace(/(name="twitter:description" content=")[^"]*/, `$1${esc(page.seo.description)}`)
    .replace('<!--@prerender-->', page.body)
}

for (const page of pages) {
  const target = join(dist, page.file)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, render(page))
}

// robots.txt et sitemap.xml : absolus, donc seulement si l'URL du site est connue.
const robots = ['User-agent: *', 'Allow: /', ...(site ? [`Sitemap: ${site}/sitemap.xml`] : [])].join('\n') + '\n'
await writeFile(join(dist, 'robots.txt'), robots)
if (site) {
  const urls = pages.filter((p) => p.path !== null).map((p) => `  <url><loc>${site}${p.path}</loc></url>`)
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  )
} else {
  console.warn('[postbuild] SITE_URL absent : sitemap.xml, liens canoniques et image de partage absolue omis.')
}

// Le service worker reçoit un identifiant de build pour renouveler son cache.
const sw = await readFile(join(dist, 'sw.js'), 'utf8')
await writeFile(join(dist, 'sw.js'), sw.replace('__BUILD__', Date.now().toString(36)))

console.log(`[postbuild] ${pages.length} pages générées${site ? ` pour ${site}` : ''}.`)
