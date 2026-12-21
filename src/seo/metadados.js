import { projects } from '../data/projects.js'
import { posts } from '../data/blog.js'
import { curriculo } from '../data/curriculo.js'

export const SITE_URL = 'https://gabrielcampeao.xyz'
export const SITE_NAME = 'Gabriel Campeão'
export const AUTOR = 'Gabriel Campeão'
export const GITHUB_URL = 'https://github.com/gabrielcampeao'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/gabrielcampe%C3%A3o/'
export const IMAGEM_PADRAO = '/og/padrao.png'

const MESES = {
  jan: '01',
  fev: '02',
  mar: '03',
  abr: '04',
  mai: '05',
  jun: '06',
  jul: '07',
  ago: '08',
  set: '09',
  out: '10',
  nov: '11',
  dez: '12',
}

export function dataIso(texto) {
  const m = /^(\w{3})\w*\s+(\d{1,2}),\s*(\d{4})$/.exec((texto || '').trim())
  if (!m) return null
  const mes = MESES[m[1].toLowerCase()]
  if (!mes) return null
  return `${m[3]}-${mes}-${m[2].padStart(2, '0')}`
}

export function cortar(texto, limite = 160) {
  const limpo = (texto || '').replace(/\s+/g, ' ').trim()
  if (limpo.length <= limite) return limpo
  const corte = limpo.slice(0, limite - 1)
  const fim = corte.lastIndexOf(' ')
  return `${corte.slice(0, fim > 80 ? fim : corte.length).replace(/[,;:.]$/, '')}.`
}

export function urlAbsoluta(caminho) {
  if (!caminho) return `${SITE_URL}${IMAGEM_PADRAO}`
  if (/^https?:\/\//.test(caminho)) return caminho
  return `${SITE_URL}${caminho.startsWith('/') ? '' : '/'}${caminho}`
}

function canonica(path) {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

const pessoa = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#pessoa`,
  name: AUTOR,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og/padrao.png`,
  jobTitle: 'Desenvolvedor Backend',
  worksFor: { '@type': 'Organization', name: 'EngagED' },
  knowsAbout: ['Node.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'Docker', 'Python', 'IA aplicada', 'Segurança de IA', 'RAG', 'LoRA', 'Injeção de prompt'],
  knowsLanguage: ['pt-BR', 'en'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Curitiba',
    addressRegion: 'PR',
    addressCountry: 'BR',
  },
  sameAs: [GITHUB_URL, LINKEDIN_URL],
}

function trilha(itens) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.nome,
      item: canonica(item.path),
    })),
  }
}

function grafo(...nos) {
  return { '@context': 'https://schema.org', '@graph': nos }
}

const DESCRICAO_HOME =
  'Desenvolvedor em Curitiba. Faço sistemas web, ferramentas de IA aplicada e segurança de agentes de IA, com código aberto no GitHub e anotações no blog.'
const DESCRICAO_PROJETOS =
  'Projetos de IA aplicada, segurança de agentes de IA e desenvolvimento web, cada um com código no GitHub, prints reais e o que aprendi fazendo.'
const DESCRICAO_BLOG =
  'Anotações sobre o que estudo e construo: agentes de IA, segurança de LLM, RAG, fine tuning, backend, Docker, Kubernetes e AWS.'

export function rotaHome() {
  return {
    path: '/',
    title: 'Gabriel Campeão | Desenvolvedor Web, IA e Segurança em Curitiba',
    description: DESCRICAO_HOME,
    image: urlAbsoluta(IMAGEM_PADRAO),
    type: 'website',
    h1: 'Gabriel Campeão',
    jsonLd: grafo(pessoa, {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#site`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: 'pt-BR',
      publisher: { '@id': `${SITE_URL}/#pessoa` },
    }),
  }
}

export function rotaProjetos() {
  return {
    path: '/projects',
    title: 'Projetos | Gabriel Campeão',
    description: DESCRICAO_PROJETOS,
    image: urlAbsoluta(IMAGEM_PADRAO),
    type: 'website',
    h1: 'Projetos',
    jsonLd: grafo(
      {
        '@type': 'CollectionPage',
        name: 'Projetos',
        url: canonica('/projects'),
        hasPart: projects.map((p) => ({ '@type': 'CreativeWork', name: p.title, url: canonica(`/projects/${p.slug}`) })),
      },
      trilha([
        { nome: 'Início', path: '/' },
        { nome: 'Projetos', path: '/projects' },
      ])
    ),
  }
}

export function rotaProjeto(p) {
  const path = `/projects/${p.slug}`
  const imagem = urlAbsoluta(p.previews?.[0]?.src)
  const obra = {
    '@type': p.githubURL ? 'SoftwareSourceCode' : 'CreativeWork',
    name: p.title,
    description: p.summary,
    url: canonica(path),
    image: imagem,
    author: { '@id': `${SITE_URL}/#pessoa` },
    keywords: (p.tags || []).join(', '),
    dateCreated: p.year,
  }
  if (p.githubURL) obra.codeRepository = p.githubURL
  return {
    path,
    title: `${p.title} | Projetos | Gabriel Campeão`,
    description: cortar(p.summary),
    image: imagem,
    type: 'website',
    h1: p.title,
    texto: [p.summary, ...(p.description || [])],
    jsonLd: grafo(
      obra,
      pessoa,
      trilha([
        { nome: 'Início', path: '/' },
        { nome: 'Projetos', path: '/projects' },
        { nome: p.title, path },
      ])
    ),
  }
}

export function rotaBlog() {
  return {
    path: '/blog',
    title: 'Blog | Gabriel Campeão',
    description: DESCRICAO_BLOG,
    image: urlAbsoluta(IMAGEM_PADRAO),
    type: 'website',
    h1: 'Blog',
    jsonLd: grafo(
      {
        '@type': 'Blog',
        name: 'Blog de Gabriel Campeão',
        url: canonica('/blog'),
        inLanguage: 'pt-BR',
        author: { '@id': `${SITE_URL}/#pessoa` },
        blogPost: posts.map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: canonica(`/blog/${p.slug}`),
          datePublished: dataIso(p.date),
        })),
      },
      pessoa,
      trilha([
        { nome: 'Início', path: '/' },
        { nome: 'Blog', path: '/blog' },
      ])
    ),
  }
}

function primeiraImagem(conteudo) {
  const m = /!\[[^\]]*\]\((\/[^)\s]+)\)/.exec(conteudo || '')
  return m ? m[1] : null
}

export function rotaPost(p) {
  const path = `/blog/${p.slug}`
  const imagem = urlAbsoluta(primeiraImagem(p.content) || IMAGEM_PADRAO)
  const data = dataIso(p.date)
  return {
    path,
    title: `${p.title} | Gabriel Campeão`,
    description: cortar(p.excerpt),
    image: imagem,
    type: 'article',
    datePublished: data,
    h1: p.title,
    texto: [p.excerpt],
    jsonLd: grafo(
      {
        '@type': 'BlogPosting',
        headline: p.title,
        description: p.excerpt,
        datePublished: data,
        dateModified: data,
        inLanguage: 'pt-BR',
        articleSection: p.category,
        url: canonica(path),
        mainEntityOfPage: canonica(path),
        image: imagem,
        author: { '@id': `${SITE_URL}/#pessoa` },
      },
      pessoa,
      trilha([
        { nome: 'Início', path: '/' },
        { nome: 'Blog', path: '/blog' },
        { nome: p.title, path },
      ])
    ),
  }
}

export function rotaCurriculo() {
  return {
    path: '/curriculo',
    title: 'Currículo | Gabriel Campeão, Desenvolvedor Backend',
    description: cortar(`Currículo de Gabriel Campeão: desenvolvedor backend com Node.js, TypeScript e PostgreSQL na EngagED, com projetos de IA aplicada e segurança de IA. PDF para baixar.`),
    image: urlAbsoluta(IMAGEM_PADRAO),
    type: 'profile',
    h1: curriculo.nome,
    texto: [curriculo.cargo, curriculo.resumo, ...curriculo.experiencias.map((e) => `${e.cargo}, ${e.empresa}, ${e.periodo}`)],
    jsonLd: grafo(
      {
        '@type': 'ProfilePage',
        url: canonica('/curriculo'),
        name: 'Currículo de Gabriel Campeão',
        mainEntity: { '@id': `${SITE_URL}/#pessoa` },
      },
      {
        ...pessoa,
        email: `mailto:${curriculo.email}`,
        hasOccupation: { '@type': 'Occupation', name: 'Desenvolvedor Backend', skills: curriculo.habilidades.map((h) => h.itens).join(', ') },
      },
      trilha([
        { nome: 'Início', path: '/' },
        { nome: 'Currículo', path: '/curriculo' },
      ])
    ),
  }
}

export function rotaNaoEncontrada() {
  return {
    path: '/404',
    title: 'Página não encontrada | Gabriel Campeão',
    description: 'Essa página não existe. Veja os projetos e o blog de Gabriel Campeão.',
    image: urlAbsoluta(IMAGEM_PADRAO),
    type: 'website',
    noindex: true,
    h1: 'Página não encontrada',
    jsonLd: null,
  }
}

export function todasAsRotas() {
  return [
    rotaHome(),
    rotaProjetos(),
    ...projects.map(rotaProjeto),
    rotaBlog(),
    ...posts.map(rotaPost),
    rotaCurriculo(),
  ]
}

export function rotaPorCaminho(pathname) {
  const limpo = pathname.replace(/\/+$/, '') || '/'
  if (limpo === '/') return rotaHome()
  if (limpo === '/projects') return rotaProjetos()
  if (limpo === '/blog') return rotaBlog()
  if (limpo === '/curriculo') return rotaCurriculo()
  const proj = /^\/projects\/([^/]+)$/.exec(limpo)
  if (proj) {
    const p = projects.find((x) => x.slug === proj[1])
    return p ? rotaProjeto(p) : rotaNaoEncontrada()
  }
  const post = /^\/blog\/([^/]+)$/.exec(limpo)
  if (post) {
    const p = posts.find((x) => x.slug === post[1])
    return p ? rotaPost(p) : rotaNaoEncontrada()
  }
  return rotaNaoEncontrada()
}

export function textoLlms() {
  const linhas = [
    '# Gabriel Campeão',
    '',
    '> Desenvolvedor em Curitiba que trabalha com desenvolvimento web, IA aplicada e segurança de agentes de IA.',
    '',
    `Faço sistemas web com React, Next.js e Java, e ferramentas de IA em Python: red team de agentes, guardrails contra injeção de prompt, RAG e fine tuning com LoRA. O código fica no GitHub (${GITHUB_URL}) e o contato profissional no LinkedIn (${LINKEDIN_URL}).`,
    '',
    '## Projetos',
    '',
    ...projects.map((p) => {
      const repo = p.githubURL ? ` Código: ${p.githubURL}` : ''
      return `- [${p.title}](${canonica(`/projects/${p.slug}`)}): ${p.summary}${repo}`
    }),
    '',
    '## Blog',
    '',
    ...[...posts]
      .sort((a, b) => (dataIso(b.date) || '').localeCompare(dataIso(a.date) || ''))
      .map((p) => `- [${p.title}](${canonica(`/blog/${p.slug}`)}): ${p.excerpt}`),
    '',
    '## Optional',
    '',
    `- [Currículo](${SITE_URL}/curriculo): experiência, habilidades e PDF para baixar`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    `- [Texto completo dos projetos e posts](${SITE_URL}/llms-full.txt)`,
    '',
  ]
  return linhas.join('\n')
}

export function textoLlmsCompleto() {
  const partes = ['# Gabriel Campeão', '', '> Texto completo dos projetos e posts de gabrielcampeao.xyz.', '']
  for (const p of projects) {
    partes.push(`## Projeto: ${p.title}`, '', `URL: ${canonica(`/projects/${p.slug}`)}`)
    if (p.githubURL) partes.push(`Código: ${p.githubURL}`)
    partes.push('', p.summary, '', ...(p.description || []).flatMap((d) => [d, '']))
    if (p.highlights?.length) partes.push(...p.highlights.map((h) => `- ${h}`), '')
  }
  for (const p of [...posts].sort((a, b) => (dataIso(b.date) || '').localeCompare(dataIso(a.date) || ''))) {
    partes.push(`## Post: ${p.title}`, '', `URL: ${canonica(`/blog/${p.slug}`)}`, `Data: ${dataIso(p.date)}`, '', p.content, '')
  }
  return partes.join('\n')
}
