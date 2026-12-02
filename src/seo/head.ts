import { en } from '../content/en'
import { es, type Copy } from '../content/es'
import { LOCALES, type Locale } from '../i18n/locale'

const DICTIONARIES: Record<Locale, Copy> = { es, en }

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeText = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const trimSlash = (url: string) => url.replace(/\/+$/, '')
export const pageUrl = (siteUrl: string, locale?: Locale) =>
  `${trimSlash(siteUrl)}/${locale ? `${locale}/` : ''}`

/** Links every language version to the others, plus the root as x-default. */
function alternates(siteUrl: string): string[] {
  return [
    ...LOCALES.map(
      (l) => `<link rel="alternate" hreflang="${l}" href="${escapeAttr(pageUrl(siteUrl, l))}">`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(pageUrl(siteUrl))}">`,
  ]
}

export function buildHead(locale: Locale, siteUrl: string): string {
  const copy = DICTIONARIES[locale]
  const url = pageUrl(siteUrl, locale)
  const title = copy.page.documentTitle
  const description = copy.meta.description
  return [
    `<title>${escapeText(title)}</title>`,
    `<meta name="description" content="${escapeAttr(description)}">`,
    `<link rel="canonical" href="${escapeAttr(url)}">`,
    ...alternates(siteUrl),
    `<meta property="og:type" content="article">`,
    `<meta property="og:title" content="${escapeAttr(title)}">`,
    `<meta property="og:description" content="${escapeAttr(description)}">`,
    `<meta property="og:url" content="${escapeAttr(url)}">`,
    `<meta property="og:locale" content="${copy.meta.ogLocale}">`,
    `<meta property="og:locale:alternate" content="${copy.meta.ogLocaleAlternate}">`,
    `<meta name="twitter:card" content="summary">`,
  ].join('\n    ')
}

/** The root page: sends each visitor to their language and is the x-default for search engines. */
export function buildRootPage(siteUrl: string): string {
  const title = `${en.page.title} · ${es.page.title}`
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeText(title)}</title>
    <meta name="description" content="${escapeAttr(en.meta.description)}">
    <link rel="canonical" href="${escapeAttr(pageUrl(siteUrl))}">
    ${alternates(siteUrl).join('\n    ')}
    <link rel="icon" type="image/svg+xml" href="./icon.svg">
    <script>
      // Same rule as detectLocale(): saved choice, then browser language, Spanish by default.
      try {
        var saved = localStorage.getItem('locale')
        var browser = (navigator.languages && navigator.languages[0]) || navigator.language || 'es'
        var lang = saved === 'es' || saved === 'en' ? saved : browser.toLowerCase().indexOf('es') === 0 ? 'es' : 'en'
        location.replace('./' + lang + '/' + location.hash)
      } catch (e) {
        location.replace('./es/')
      }
    </script>
  </head>
  <body>
    <p><a href="./es/" hreflang="es" lang="es">Español</a> · <a href="./en/" hreflang="en" lang="en">English</a></p>
  </body>
</html>
`
}

export function buildSitemap(siteUrl: string): string {
  const links = LOCALES.map(
    (l) =>
      `    <xhtml:link rel="alternate" hreflang="${l}" href="${escapeAttr(pageUrl(siteUrl, l))}"/>`,
  )
  const xdefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeAttr(pageUrl(siteUrl))}"/>`
  const entries = LOCALES.map(
    (l) => `  <url>
    <loc>${escapeText(pageUrl(siteUrl, l))}</loc>
${[...links, xdefault].join('\n')}
  </url>`,
  )
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`
}

/** Crawlers only read robots.txt at the root of a domain, so under a sub-path there is nothing to write. */
export function buildRobots(siteUrl: string): string | null {
  if (new URL(siteUrl).pathname.replace(/\/+$/, '') !== '') return null
  return `User-agent: *\nAllow: /\n\nSitemap: ${trimSlash(siteUrl)}/sitemap.xml\n`
}
