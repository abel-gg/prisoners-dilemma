/** @vitest-environment node */
/// <reference types="node" />
import { describe, expect, test } from 'vitest'
import { readFileSync } from 'node:fs'

// Read from disk: Vitest does not load stylesheet contents, even with ?raw.
const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf-8')

function token(name: string, theme: 'light' | 'dark'): string {
  const pair = css.match(
    new RegExp(`--${name}:\\s*light-dark\\((#[0-9a-f]{6}),\\s*(#[0-9a-f]{6})\\)`, 'i'),
  )
  if (pair) return theme === 'light' ? pair[1] : pair[2]
  const single = css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i'))
  if (!single) throw new Error(`Token --${name} not found`)
  return single[1]
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// [text, background, minimum ratio]: 4.5 for text, 3 for large text and UI outlines.
const PAIRS: [string, string, number][] = [
  ['ink', 'ground', 4.5],
  ['muted', 'ground', 4.5],
  ['ink', 'field', 4.5],
  ['muted', 'field', 4.5],
  ['ground', 'ink', 4.5],
  ['on-coop', 'coop', 4.5],
  ['on-defect', 'defect', 4.5],
  ['defect-text', 'ground', 4.5],
  ['defect-text', 'field', 4.5],
  ['coop', 'ground', 3],
  ['line', 'ground', 3],
]

describe.each(['light', 'dark'] as const)('%s theme', (theme) => {
  test.each(PAIRS)('%s on %s reaches %s:1', (fg, bg, min) => {
    expect(contrast(token(fg, theme), token(bg, theme))).toBeGreaterThanOrEqual(min)
  })
})
