import { expect, test } from 'vitest'
import { runEcology } from './ecology'

const matrix = [
  [600, 199],
  [204, 200],
]
const ids = ['tit-for-tat', 'all-d']

test('primera generación: TFT pasa de 0,5 a 0,66417', () => {
  const r = runEcology(matrix, ids, 1)
  expect(r.generations).toHaveLength(2)
  expect(r.generations[0]).toEqual([0.5, 0.5])
  expect(r.generations[1][0]).toBeCloseTo(0.66417, 4)
})

test('las proporciones suman 1 y nunca son negativas', () => {
  const r = runEcology(matrix, ids, 1000)
  for (const g of r.generations) {
    expect(g.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9)
    expect(g.every((p) => p >= 0)).toBe(true)
  }
})

test('tras 1000 generaciones TFT domina', () => {
  const r = runEcology(matrix, ids, 1000)
  expect(r.generations[1000][0]).toBeGreaterThan(0.99)
})

test('admite una proporción inicial distinta', () => {
  const r = runEcology(matrix, ids, 0, [0.1, 0.9])
  expect(r.generations[0]).toEqual([0.1, 0.9])
})
