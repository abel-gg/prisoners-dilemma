import { describe, expect, test } from 'vitest'
import { detectTheme } from './theme'

describe('detectTheme', () => {
  test('a stored choice wins over the system preference', () => {
    expect(detectTheme('light', true)).toBe('light')
    expect(detectTheme('dark', false)).toBe('dark')
  })

  test('without a stored choice, follows the system', () => {
    expect(detectTheme(null, true)).toBe('dark')
    expect(detectTheme(null, false)).toBe('light')
  })

  test('ignores an invalid stored value', () => {
    expect(detectTheme('sepia', true)).toBe('dark')
  })
})
