import { expect, test } from 'vitest'
import { chiSquarePValue } from './stats'

test('reparto exactamente igual: p = 1', () => {
  expect(chiSquarePValue(28, 28)).toBeCloseTo(1, 6)
})

test('reparto 10/4: p ≈ 0,1088', () => {
  expect(chiSquarePValue(10, 4)).toBeCloseTo(0.1088, 3)
})

test('reparto 56/0: p casi nulo', () => {
  expect(chiSquarePValue(56, 0)).toBeLessThan(1e-10)
})

test('sin observaciones: p = 1', () => {
  expect(chiSquarePValue(0, 0)).toBe(1)
})
