import { expect, test } from 'vitest'
import { AXELROD_PAYOFFS, score } from './payoffs'

test('pagos de Axelrod para cada combinación de jugadas', () => {
  expect(score('C', 'C')).toEqual([3, 3])
  expect(score('C', 'D')).toEqual([0, 5])
  expect(score('D', 'C')).toEqual([5, 0])
  expect(score('D', 'D')).toEqual([1, 1])
})

test('la matriz cumple las condiciones del dilema: T > R > P > S y 2R > T + S', () => {
  const { R, T, P, S } = AXELROD_PAYOFFS
  expect(T > R && R > P && P > S).toBe(true)
  expect(2 * R > T + S).toBe(true)
})

test('score admite otra matriz de pagos', () => {
  expect(score('D', 'C', { R: 2, T: 4, P: 1, S: 0 })).toEqual([4, 0])
})
