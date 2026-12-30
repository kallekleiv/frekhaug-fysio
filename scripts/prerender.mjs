// Runs after the Vite build. Writes finished HTML for every page, so that Facebook,
// iMessage and other link previews can read the site without running JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { render, pages, notFound, redirects, clinicJsonLd, SITE_URL, asset } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<!--head-->') || !template.includes('<!--app-->')) {
  throw new Error('index.html must contain <!--head--> and <!--app-->')
}

// On the temporary github.io address, keep search engines away: the real site is SITE_URL.
const temporary = asset('/') !== '/'

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head({ path, title, description }) {
  const tags = [`<title>${escape(title)}</title>`, `<meta name="description" content="${escape(description)}" />`]
  if (path === notFound.path || temporary) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')
  tags.push(
    `<link rel="canonical" href="${SITE_URL}${path}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="nb_NO" />',
    `<meta property="og:url" content="${SITE_URL}${path}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${SITE_URL}/images/og.jpg" />`
  )
  if (path === '/') tags.push(`<script type="application/ld+json">${JSON.stringify(clinicJsonLd)}</script>`)
  return tags.join('\n    ')
}

const build = (page) =>
  template.replace('<!--head-->', () => head(page)).replace('<!--app-->', () => render(page.path))

async function writePage(path, html) {
  await mkdir(`dist${path}`, { recursive: true })
  await writeFile(`dist${path}/index.html`, html)
}

for (const page of pages) await writePage(page.path, build(page))
await writeFile('dist/404.html', build(notFound))

// GitHub Pages cannot send 301 redirects, so old addresses get a small page that forwards.
for (const [from, to] of Object.entries(redirects)) {
  await writePage(
    from,
    `<!DOCTYPE html>
<html lang="nb">
  <head>
    <meta charset="UTF-8" />
    <title>Siden er flyttet</title>
    <link rel="canonical" href="${SITE_URL}${to}" />
    <meta http-equiv="refresh" content="0; url=${asset(to)}" />
  </head>
  <body><a href="${asset(to)}">Siden er flyttet hit</a></body>
</html>
`
  )
}

const urls = pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join('\n')
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
await rm('dist-ssr', { recursive: true })
console.log(`Prerendered ${pages.length} pages, 404 and ${Object.keys(redirects).length} redirects`)
