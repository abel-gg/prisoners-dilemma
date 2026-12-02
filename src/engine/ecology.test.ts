import { expect, test } from 'vitest'
import { extinctionGeneration, runEcology } from './ecology'

const matrix = [
  [600, 199],
  [204, 200],
]
const ids = ['tit-for-tat', 'all-d']

test('first generation: TFT grows from 0.5 to 0.66417', () => {
  const r = runEcology(matrix, ids, 1)
  expect(r.generations).toHaveLength(2)
  expect(r.generations[0]).toEqual([0.5, 0.5])
  expect(r.generations[1][0]).toBeCloseTo(0.66417, 4)
})

test('shares sum to 1 and are never negative', () => {
  const r = runEcology(matrix, ids, 1000)
  for (const g of r.generations) {
    expect(g.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9)
    expect(g.every((p) => p >= 0)).toBe(true)
  }
})

test('after 1000 generations TFT dominates', () => {
  const r = runEcology(matrix, ids, 1000)
  expect(r.generations[1000][0]).toBeGreaterThan(0.99)
})

test('accepts a custom initial distribution', () => {
  const r = runEcology(matrix, ids, 0, [0.1, 0.9])
  expect(r.generations[0]).toEqual([0.1, 0.9])
})

test('a strategy dies out at the generation after which it never recovers', () => {
  expect(extinctionGeneration([0.5, 1e-7, 0.3, 1e-8, 1e-9], 1e-6)).toBe(3)
  expect(extinctionGeneration([1e-7, 1e-8], 1e-6)).toBe(0)
})

test('a strategy that ends above the threshold has not died out, even after a dip', () => {
  expect(extinctionGeneration([0.5, 1e-7, 0.3], 1e-6)).toBeNull()
  expect(extinctionGeneration([0.5, 0.4], 1e-6)).toBeNull()
})
