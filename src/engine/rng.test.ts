import { describe, expect, test } from 'vitest'
import { createRng, deriveSeed } from './rng'

describe('createRng', () => {
  test('same seed, same sequence', () => {
    const a = createRng(42)
    const b = createRng(42)
    const seqA = Array.from({ length: 100 }, () => a.next())
    const seqB = Array.from({ length: 100 }, () => b.next())
    expect(seqA).toEqual(seqB)
  })

  test('different seeds, different sequences', () => {
    const a = createRng(1)
    const b = createRng(2)
    const seqA = Array.from({ length: 20 }, () => a.next())
    const seqB = Array.from({ length: 20 }, () => b.next())
    expect(seqA).not.toEqual(seqB)
  })

  test('next() returns values in [0, 1)', () => {
    const rng = createRng(7)
    for (let i = 0; i < 10_000; i++) {
      const x = rng.next()
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThan(1)
    }
  })

  test('chance(0) is never true and chance(1) is always true', () => {
    const rng = createRng(3)
    for (let i = 0; i < 1000; i++) {
      expect(rng.chance(0)).toBe(false)
      expect(rng.chance(1)).toBe(true)
    }
  })

  test('int(5, 15) covers both bounds and nothing outside them', () => {
    const rng = createRng(11)
    const seen = new Set<number>()
    for (let i = 0; i < 10_000; i++) {
      const n = rng.int(5, 15)
      expect(Number.isInteger(n)).toBe(true)
      expect(n).toBeGreaterThanOrEqual(5)
      expect(n).toBeLessThanOrEqual(15)
      seen.add(n)
    }
    expect(seen.has(5)).toBe(true)
    expect(seen.has(15)).toBe(true)
  })

  test('uniform(a, b) stays in [a, b)', () => {
    const rng = createRng(5)
    for (let i = 0; i < 1000; i++) {
      const x = rng.uniform(0.3, 0.7)
      expect(x).toBeGreaterThanOrEqual(0.3)
      expect(x).toBeLessThan(0.7)
    }
  })
})

describe('deriveSeed', () => {
  test('is stable and depends on the order of its parts', () => {
    expect(deriveSeed(1, 'tft', 'random')).toBe(deriveSeed(1, 'tft', 'random'))
    expect(deriveSeed(1, 'tft', 'random')).not.toBe(deriveSeed(1, 'random', 'tft'))
  })

  test('returns an unsigned 32-bit integer', () => {
    const s = deriveSeed(1980, 0, 'a', 'b', 'A')
    expect(Number.isInteger(s)).toBe(true)
    expect(s).toBeGreaterThanOrEqual(0)
    expect(s).toBeLessThan(2 ** 32)
  })
})
