/**
 * Turns the client build into one static page per language (/es/, /en/) with
 * the content and SEO tags already in the HTML, a root page that redirects to
 * the visitor's language, a sitemap and, at a domain root, robots.txt.
 *
 * Runs after `vite build` and `vite build --ssr`. Set SITE_URL to the public
 * address of the site (used for canonical and hreflang links).
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { LOCALES } from '../src/i18n/locale'
import { buildHead, buildRobots, buildRootPage, buildSitemap } from '../src/seo/head'

const SITE_URL = process.env.SITE_URL ?? 'https://abel-gg.github.io/dilema-prisionero'

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')
const ssrEntry = join(root, 'dist-ssr', 'entry-server.js')

const { render } = (await import(
  pathToFileURL(ssrEntry).href
)) as typeof import('../src/entry-server')

const template = readFileSync(join(dist, 'index.html'), 'utf-8')
if (!template.includes('<!--head-->') || !template.includes('<!--app-->')) {
  throw new Error('index.html must contain the <!--head--> and <!--app--> placeholders')
}

for (const locale of LOCALES) {
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${locale}">`)
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace('<!--head-->', buildHead(locale, SITE_URL))
    .replace('<!--app-->', render(locale))
    // The page moves one folder down: relative asset paths need one more level.
    .replace(/(href|src)="\.\//g, '$1="../')
  mkdirSync(join(dist, locale), { recursive: true })
  writeFileSync(join(dist, locale, 'index.html'), html)
}

writeFileSync(join(dist, 'index.html'), buildRootPage(SITE_URL))
writeFileSync(join(dist, 'sitemap.xml'), buildSitemap(SITE_URL))
const robots = buildRobots(SITE_URL)
if (robots) writeFileSync(join(dist, 'robots.txt'), robots)
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })

console.log(`Prerendered ${LOCALES.map((l) => `/${l}/`).join(', ')} for ${SITE_URL}`)
