// Après `vite build` : écrit un fichier HTML par page avec son titre, sa description,
// sa canonique et ses balises Open Graph déjà dans le <head>, pour les robots qui
// n'exécutent pas le JavaScript (réseaux sociaux, robots d'IA). Génère aussi le
// sitemap (pages statiques + articles du blog) et la page 404.
import { readFile, writeFile, mkdir } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const dist = join(root, "dist")
const seo = JSON.parse(await readFile(join(root, "src/lib/seo-routes.json"), "utf8"))
const template = await readFile(join(dist, "index.html"), "utf8")

const INDEX_ROBOTS = "index, follow, max-snippet:-1, max-image-preview:large"
const NAV = [
  ["/", "Accueil"],
  ["/services", "Services"],
  ["/tarifs", "Tarifs"],
  ["/a-propos", "À propos"],
  ["/blog", "Blog"],
  ["/temoignages", "Témoignages"],
  ["/contact", "Contact"],
]

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

function setAttr(html, selector, value) {
  const re = new RegExp(`(<meta ${selector} content=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`Balise absente du template : ${selector}`)
  return html.replace(re, `$1${esc(value)}$2`)
}

function render({ path, title, description, noindex = false, canonical = true, faq = false, jsonLd }) {
  const fullTitle = title ? `${title} | ${seo.siteName}` : seo.defaultTitle
  const url = `${seo.baseUrl}${path === "/" ? "/" : path}`
  let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(fullTitle)}</title>`)

  html = setAttr(html, 'name="description"', description)
  html = setAttr(html, 'name="robots"', noindex ? "noindex, nofollow" : INDEX_ROBOTS)
  html = setAttr(html, 'property="og:title"', fullTitle)
  html = setAttr(html, 'property="og:description"', description)
  html = setAttr(html, 'property="og:url"', url)
  html = setAttr(html, 'name="twitter:title"', fullTitle)
  html = setAttr(html, 'name="twitter:description"', description)

  html = canonical
    ? html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
    : html.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, "")

  if (!faq) {
    html = html.replace(/\s*<!-- JSON-LD: FAQPage[^>]*-->\s*<script type="application\/ld\+json" id="ld-faq">[\s\S]*?<\/script>/, "")
  }
  if (jsonLd) {
    const json = JSON.stringify(jsonLd).replace(/</g, "\\u003c")
    html = html.replace("</head>", `  <script type="application/ld+json">${json}</script>\n  </head>`)
  }

  // Contenu de secours lisible sans JavaScript (titre, résumé, liens internes)
  const links = NAV.map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join(" · ")
  const fallback = `<noscript><h1>${esc(title || seo.siteName)}</h1><p>${esc(description)}</p><nav>${links}</nav></noscript>`
  return html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${fallback}`)
}

async function write(file, html) {
  const out = join(dist, file)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
}

async function fetchPosts() {
  const api = process.env.VITE_API_URL
  if (!api) {
    console.warn("[prerender] VITE_API_URL absent : articles du blog ignorés")
    return []
  }
  try {
    const res = await fetch(`${api}/api/blog`, { signal: AbortSignal.timeout(15000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const { posts } = await res.json()
    return Array.isArray(posts) ? posts : []
  } catch (err) {
    console.warn(`[prerender] API blog injoignable (${err.message}) : articles ignorés`)
    return []
  }
}

// 1. Pages statiques
const sitemap = []
for (const [path, route] of Object.entries(seo.routes)) {
  await write(path === "/" ? "index.html" : `${path.slice(1)}.html`, render({ path, ...route, faq: path === "/" }))
  if (!route.noindex) sitemap.push({ loc: `${seo.baseUrl}${path}`, changefreq: route.changefreq, priority: route.priority })
}

// 2. Articles du blog
const posts = await fetchPosts()
for (const post of posts) {
  if (!post?.slug || !/^[a-z0-9-]+$/i.test(post.slug)) continue
  const path = `/blog/${post.slug}`
  const url = `${seo.baseUrl}${path}`
  await write(`blog/${post.slug}.html`, render({
    path,
    title: post.title,
    description: post.excerpt || seo.routes["/blog"].description,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      articleSection: post.category,
      inLanguage: "fr-FR",
      url,
      mainEntityOfPage: url,
      image: `${seo.baseUrl}${seo.defaultImage}`,
      ...(post.published_at && { datePublished: post.published_at }),
      author: { "@id": `${seo.baseUrl}/#organization` },
      publisher: { "@id": `${seo.baseUrl}/#organization` },
    },
  }))
  sitemap.push({ loc: url, lastmod: post.published_at?.slice(0, 10), changefreq: "monthly", priority: "0.7" })
}

// 3. Article publié après le build : coquille sans canonique (le JS la renseigne)
await write("blog/_post.html", render({
  path: "/blog",
  title: "Article",
  description: seo.routes["/blog"].description,
  canonical: false,
}))

// 4. Page 404 (servie avec le statut 404 par Vercel)
await write("404.html", render({
  path: "/404",
  title: "Page introuvable",
  description: "Cette page n'existe pas ou a été déplacée.",
  noindex: true,
  canonical: false,
}))

// 5. Sitemap
const urls = sitemap
  .map(({ loc, lastmod, changefreq, priority }) =>
    [
      "  <url>",
      `    <loc>${esc(loc)}</loc>`,
      lastmod && `    <lastmod>${lastmod}</lastmod>`,
      changefreq && `    <changefreq>${changefreq}</changefreq>`,
      priority && `    <priority>${priority}</priority>`,
      "  </url>",
    ].filter(Boolean).join("\n"))
  .join("\n")
await write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)

console.log(`[prerender] ${Object.keys(seo.routes).length} pages, ${posts.length} articles, sitemap de ${sitemap.length} URL`)
