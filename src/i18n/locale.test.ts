import { describe, expect, test } from 'vitest'
import { detectLocale } from './locale'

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
