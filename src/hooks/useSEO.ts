import { useEffect } from "react"
import seo from "@/lib/seo-routes.json"

interface SEOProps {
  title?: string
  description?: string
  ogImage?: string
  /** Chemin canonique (ex. "/services"). Par défaut : le chemin courant. */
  canonical?: string
  /** Exclut la page de l'index des moteurs de recherche. */
  noindex?: boolean
  /** Données structurées propres à la page (schema.org). */
  jsonLd?: Record<string, unknown>
  /** Désactive le hook tant que les données de la page ne sont pas chargées. */
  enabled?: boolean
}

type RouteKey = keyof typeof seo.routes
type RouteEntry = { title?: string; description: string; noindex?: boolean }

const INDEX_ROBOTS = "index, follow, max-snippet:-1, max-image-preview:large"

/** Métadonnées d'une page statique, partagées avec le prérendu du build. */
export function pageSEO(path: RouteKey): SEOProps {
  const route = seo.routes[path] as RouteEntry
  return { title: route.title, description: route.description, noindex: route.noindex, canonical: path }
}

function setMeta(key: string, content: string, isProperty = false) {
  const attr = isProperty ? "property" : "name"
  let meta = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!meta) {
    meta = document.createElement("meta")
    meta.setAttribute(attr, key)
    document.head.appendChild(meta)
  }
  meta.setAttribute("content", content)
}

export function useSEO({ title, description, ogImage, canonical, noindex, jsonLd, enabled = true }: SEOProps = {}) {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : ""

  useEffect(() => {
    if (!enabled) return

    const fullTitle = title ? `${title} | ${seo.siteName}` : seo.defaultTitle
    document.title = fullTitle
    setMeta("og:title", fullTitle, true)
    setMeta("twitter:title", fullTitle)

    if (description) {
      setMeta("description", description)
      setMeta("og:description", description, true)
      setMeta("twitter:description", description)
    }

    const image = `${seo.baseUrl}${ogImage ?? seo.defaultImage}`
    setMeta("og:image", image, true)
    setMeta("twitter:image", image)

    setMeta("robots", noindex ? "noindex, nofollow" : INDEX_ROBOTS)

    const url = `${seo.baseUrl}${canonical ?? window.location.pathname}`
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement("link")
      link.rel = "canonical"
      document.head.appendChild(link)
    }
    link.href = url
    setMeta("og:url", url, true)

    let script: HTMLScriptElement | null = null
    if (jsonLdString) {
      script = document.createElement("script")
      script.type = "application/ld+json"
      script.dataset.pageJsonld = ""
      script.textContent = jsonLdString
      document.head.appendChild(script)
    }
    return () => script?.remove()
  }, [title, description, ogImage, canonical, noindex, jsonLdString, enabled])
}
