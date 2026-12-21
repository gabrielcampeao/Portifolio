import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function definirMeta(atributo, chave, valor) {
  let el = document.head.querySelector(`meta[${atributo}="${chave}"]`)
  if (!valor) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(atributo, chave)
    document.head.appendChild(el)
  }
  el.setAttribute('content', valor)
}

function definirCanonica(url) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', url)
}

function definirJsonLd(dados) {
  let el = document.head.querySelector('script[data-seo="jsonld"]')
  if (!dados) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.dataset.seo = 'jsonld'
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(dados)
}

export function SeoDaRota() {
  const { pathname } = useLocation()
  useEffect(() => {
    let ativo = true
    import('./metadados').then(({ rotaPorCaminho, SITE_URL, SITE_NAME }) => {
      if (!ativo) return
      const r = rotaPorCaminho(pathname)
      const url = r.path === '/404' ? `${SITE_URL}${pathname}` : r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`
      document.title = r.title
      definirMeta('name', 'description', r.description)
      definirMeta('name', 'robots', r.noindex ? 'noindex' : null)
      definirMeta('property', 'og:title', r.title)
      definirMeta('property', 'og:description', r.description)
      definirMeta('property', 'og:url', url)
      definirMeta('property', 'og:image', r.image)
      definirMeta('property', 'og:type', r.type)
      definirMeta('property', 'og:site_name', SITE_NAME)
      definirMeta('property', 'og:locale', 'pt_BR')
      definirMeta('property', 'article:published_time', r.datePublished || null)
      definirMeta('name', 'twitter:card', 'summary_large_image')
      definirMeta('name', 'twitter:title', r.title)
      definirMeta('name', 'twitter:description', r.description)
      definirMeta('name', 'twitter:image', r.image)
      definirCanonica(url)
      definirJsonLd(r.jsonLd)
    })
    return () => {
      ativo = false
    }
  }, [pathname])
  return null
}
