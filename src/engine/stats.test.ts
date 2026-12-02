import { expect, test } from 'vitest'
import { chiSquarePValue } from './stats'

test('exactly even split: p = 1', () => {
  expect(chiSquarePValue(28, 28)).toBeCloseTo(1, 6)
})

test('10/4 split: p ≈ 0.1088', () => {
  expect(chiSquarePValue(10, 4)).toBeCloseTo(0.1088, 3)
})

test('56/0 split: p is close to zero', () => {
  expect(chiSquarePValue(56, 0)).toBeLessThan(1e-10)
})

test('no observations: p = 1', () => {
  expect(chiSquarePValue(0, 0)).toBe(1)
})
