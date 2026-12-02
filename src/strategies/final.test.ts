import { expect, test } from 'vitest'
import { withFinalDefections } from './final'
import type { Action, MatchView, Strategy } from '../engine/types'
import { createRng } from '../engine/rng'
import { AXELROD_PAYOFFS } from '../engine/payoffs'

function run(strategy: Strategy, matchLength: number): Action[] {
  const own: Action[] = []
  const opp: Action[] = []
  for (let t = 0; t < matchLength; t++) {
    const view: MatchView = { own, opp, matchLength, rng: createRng(1), payoffs: AXELROD_PAYOFFS }
    own.push(strategy.decide(view))
    opp.push('C')
  }
  return own
}

test('forces D on the last two moves of a 200-move match', () => {
  const moves = run(withFinalDefections(2, { decide: () => 'C' }), 200)
  expect(moves.slice(0, 198).every((m) => m === 'C')).toBe(true)
  expect(moves.slice(198)).toEqual(['D', 'D'])
})

test('in a one-move match, that move is D', () => {
  expect(run(withFinalDefections(2, { decide: () => 'C' }), 1)).toEqual(['D'])
})

test('the inner strategy is consulted on every move', () => {
  let calls = 0
  run(
    withFinalDefections(2, {
      decide: () => {
        calls++
        return 'C'
      },
    }),
    200,
  )
  expect(calls).toBe(200)
})
