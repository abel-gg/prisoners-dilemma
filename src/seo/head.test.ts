import { describe, expect, test } from 'vitest'
import { buildHead, buildRobots, buildSitemap } from './head'

const SITE = 'https://example.org/dilema'

describe('buildHead', () => {
  const es = buildHead('es', SITE)
  const en = buildHead('en', SITE)

  test('sets a language-specific title and description', () => {
    expect(es).toContain('<title>El dilema del prisionero y el torneo de Axelrod</title>')
    expect(en).toContain('<title>The Prisoner’s Dilemma and Axelrod’s tournament</title>')
    expect(es).toMatch(/<meta name="description" content="[^"]*dilema del prisionero[^"]*">/)
    expect(en).toMatch(/<meta name="description" content="[^"]*prisoner’s dilemma[^"]*">/i)
  })

  test('points the canonical URL at its own language', () => {
    expect(es).toContain('<link rel="canonical" href="https://example.org/dilema/es/">')
    expect(en).toContain('<link rel="canonical" href="https://example.org/dilema/en/">')
  })

  test('lists every language version plus x-default in both pages', () => {
    for (const head of [es, en]) {
      expect(head).toContain(
        '<link rel="alternate" hreflang="es" href="https://example.org/dilema/es/">',
      )
      expect(head).toContain(
        '<link rel="alternate" hreflang="en" href="https://example.org/dilema/en/">',
      )
      expect(head).toContain(
        '<link rel="alternate" hreflang="x-default" href="https://example.org/dilema/">',
      )
    }
  })

  test('adds Open Graph tags with the right locale', () => {
    expect(es).toContain('<meta property="og:locale" content="es_ES">')
    expect(es).toContain('<meta property="og:locale:alternate" content="en_GB">')
    expect(en).toContain('<meta property="og:locale" content="en_GB">')
  })

  test('escapes quotes in attribute values', () => {
    expect(en).not.toMatch(/content="[^"]*"[^ >/]/)
  })
})

describe('buildSitemap', () => {
  test('lists both language URLs with their alternates', () => {
    const xml = buildSitemap(SITE)
    expect(xml).toContain('<loc>https://example.org/dilema/es/</loc>')
    expect(xml).toContain('<loc>https://example.org/dilema/en/</loc>')
    expect(xml.match(/xhtml:link/g)).toHaveLength(6)
  })
})

describe('buildRobots', () => {
  test('points crawlers to the sitemap when the site sits at the root of its domain', () => {
    expect(buildRobots('https://example.org/')).toBe(
      'User-agent: *\nAllow: /\n\nSitemap: https://example.org/sitemap.xml\n',
    )
  })

  test('writes nothing under a sub-path, where crawlers never read robots.txt', () => {
    expect(buildRobots('https://abel-gg.github.io/dilema-prisionero')).toBeNull()
  })
})
