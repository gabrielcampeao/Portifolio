import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const DIST = path.resolve('dist')
const modulo = path.resolve('dist-seo', 'metadados.js')
const seo = await import(pathToFileURL(modulo).href)

const base = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')

function esc(texto) {
  return String(texto ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function limparHead(html) {
  return html
    .replace(/\s*<title>[\s\S]*?<\/title>/, '')
    .replace(/\s*<meta name="(description|robots|twitter:[a-z]+)"[^>]*>/g, '')
    .replace(/\s*<meta property="(og:[a-z:_]+|article:[a-z_]+)"[^>]*>/g, '')
    .replace(/\s*<link rel="canonical"[^>]*>/g, '')
}

function headDaRota(r) {
  const url = r.path === '/' ? `${seo.SITE_URL}/` : `${seo.SITE_URL}${r.path}`
  const tags = [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    r.noindex ? '<meta name="robots" content="noindex" />' : '',
    r.noindex ? '' : `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(r.image)}" />`,
    `<meta property="og:type" content="${esc(r.type)}" />`,
    `<meta property="og:site_name" content="${esc(seo.SITE_NAME)}" />`,
    '<meta property="og:locale" content="pt_BR" />',
    r.datePublished ? `<meta property="article:published_time" content="${esc(r.datePublished)}" />` : '',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${esc(r.image)}" />`,
    r.jsonLd
      ? `<script type="application/ld+json" data-seo="jsonld">${JSON.stringify(r.jsonLd).replace(/</g, '\\u003c')}</script>`
      : '',
  ]
  return tags.filter(Boolean).map((t) => `  ${t}`).join('\n')
}

function corpoDaRota(r, rotas) {
  const paragrafos = (r.texto || [r.description]).map((t) => `<p>${esc(t)}</p>`).join('')
  const links = rotas
    .filter((x) => x.path !== r.path)
    .slice(0, 40)
    .map((x) => `<li><a href="${esc(x.path)}">${esc(x.h1)}</a></li>`)
    .join('')
  return `<main><h1>${esc(r.h1)}</h1>${paragrafos}<nav><ul>${links}</ul></nav></main>`
}

function montar(r, rotas) {
  const html = limparHead(base).replace('</head>', `${headDaRota(r)}\n</head>`)
  return html.replace('<div id="root"></div>', `<div id="root">${corpoDaRota(r, rotas)}</div>`)
}

function gravar(relativo, conteudo) {
  const destino = path.join(DIST, relativo)
  fs.mkdirSync(path.dirname(destino), { recursive: true })
  fs.writeFileSync(destino, conteudo, 'utf8')
}

const rotas = seo.todasAsRotas()

for (const r of rotas) {
  const arquivo = r.path === '/' ? 'index.html' : `${r.path.slice(1)}/index.html`
  gravar(arquivo, montar(r, rotas))
}

gravar('404.html', montar(seo.rotaNaoEncontrada(), rotas))

const hoje = new Date().toISOString().slice(0, 10)
const urls = rotas
  .map((r) => {
    const loc = r.path === '/' ? `${seo.SITE_URL}/` : `${seo.SITE_URL}${r.path}`
    return `  <url><loc>${loc}</loc><lastmod>${r.datePublished || hoje}</lastmod></url>`
  })
  .join('\n')
gravar(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)

gravar('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${seo.SITE_URL}/sitemap.xml\n`)
gravar('llms.txt', seo.textoLlms())
gravar('llms-full.txt', seo.textoLlmsCompleto())

fs.rmSync(path.resolve('dist-seo'), { recursive: true, force: true })
console.log(`SEO: ${rotas.length} rotas, 404.html, sitemap.xml, robots.txt, llms.txt e llms-full.txt em dist/`)
