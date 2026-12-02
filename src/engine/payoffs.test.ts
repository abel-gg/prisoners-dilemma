import { expect, test } from 'vitest'
import { AXELROD_PAYOFFS, score } from './payoffs'

test('Axelrod payoffs for every pair of moves', () => {
  expect(score('C', 'C')).toEqual([3, 3])
  expect(score('C', 'D')).toEqual([0, 5])
  expect(score('D', 'C')).toEqual([5, 0])
  expect(score('D', 'D')).toEqual([1, 1])
})

test('payoffs satisfy the dilemma conditions: T > R > P > S and 2R > T + S', () => {
  const { R, T, P, S } = AXELROD_PAYOFFS
  expect(T > R && R > P && P > S).toBe(true)
  expect(2 * R > T + S).toBe(true)
})

test('score accepts a custom payoff matrix', () => {
  expect(score('D', 'C', { R: 2, T: 4, P: 1, S: 0 })).toEqual([4, 0])
})
