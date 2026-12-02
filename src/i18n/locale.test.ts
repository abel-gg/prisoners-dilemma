import { describe, expect, test } from 'vitest'
import { detectLocale, localeFromPath } from './locale'

describe('detectLocale', () => {
  test('a stored choice wins over the browser language', () => {
    expect(detectLocale('es', ['en-US'])).toBe('es')
    expect(detectLocale('en', ['es-ES'])).toBe('en')
  })

  test('ignores an invalid stored value', () => {
    expect(detectLocale('fr', ['es-ES'])).toBe('es')
  })

  test('Spanish browsers get Spanish', () => {
    expect(detectLocale(null, ['es-AR', 'en'])).toBe('es')
  })

  test('any other browser language gets English', () => {
    expect(detectLocale(null, ['en-GB'])).toBe('en')
    expect(detectLocale(null, ['fr-FR'])).toBe('en')
  })

  test('falls back to Spanish when the browser reports nothing', () => {
    expect(detectLocale(null, [])).toBe('es')
  })
})

describe('localeFromPath', () => {
  test('reads the language from the first path segment', () => {
    expect(localeFromPath('/es/')).toBe('es')
    expect(localeFromPath('/en/')).toBe('en')
  })

  test('works under a sub-path such as a GitHub Pages project', () => {
    expect(localeFromPath('/dilema-prisionero/en/')).toBe('en')
    expect(localeFromPath('/dilema-prisionero/es/index.html')).toBe('es')
  })

  test('returns null when the path names no language', () => {
    expect(localeFromPath('/')).toBeNull()
    expect(localeFromPath('/dilema-prisionero/')).toBeNull()
  })
})
