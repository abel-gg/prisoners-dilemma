import { describe, expect, test } from 'vitest'
import { playAgainst } from './testing'
import { freshStartAllowed, tidemanChieruzzi } from './tidemanChieruzzi'
import type { Action } from '../engine/types'

const C: Action = 'C'
const D: Action = 'D'

describe('freshStartAllowed', () => {
  // N = 100: mean 50, standard deviation 5, 3σ bounds: 35 and 65.
  const base = {
    currentRound: 120,
    lastFreshStart: 0,
    scoreDiff: 10,
    matchLength: 200,
    oppLastMove: C,
    rememberedDefections: 35,
    oppMovesSoFar: 100,
  }

  test('allowed at the lower 3σ bound', () => {
    expect(freshStartAllowed(base)).toBe(true)
  })
  test('not allowed within the bounds', () => {
    expect(freshStartAllowed({ ...base, rememberedDefections: 36 })).toBe(false)
  })
  test('allowed at the upper 3σ bound', () => {
    expect(freshStartAllowed({ ...base, rememberedDefections: 65 })).toBe(true)
  })
  test('requires being 10 points ahead', () => {
    expect(freshStartAllowed({ ...base, scoreDiff: 9 })).toBe(false)
  })
  test('requires at least 10 moves left', () => {
    expect(freshStartAllowed({ ...base, matchLength: 129 })).toBe(false)
  })
  test('requires 20 moves since the last fresh start', () => {
    expect(freshStartAllowed({ ...base, lastFreshStart: 101 })).toBe(false)
  })
  test('requires the opponent to have just cooperated', () => {
    expect(freshStartAllowed({ ...base, oppLastMove: D })).toBe(false)
  })
})

describe('Tideman & Chieruzzi', () => {
  test('vs ALL-C cooperates until the last two moves', () => {
    const moves = playAgainst(tidemanChieruzzi, [C], { rounds: 200 })
    expect(moves.slice(0, 198).every((m) => m === C)).toBe(true)
    expect(moves.slice(198)).toEqual([D, D])
  })

  test('vs ALL-D cooperates on move 1 and defects on every other move', () => {
    const moves = playAgainst(tidemanChieruzzi, [D], { rounds: 200 })
    expect(moves[0]).toBe(C)
    expect(moves.slice(1).every((m) => m === D)).toBe(true)
  })

  test('each retaliation run is one move longer than the last', () => {
    const opp: Action[] = Array.from({ length: 12 }, (_, i) => (i === 1 || i === 5 ? D : C))
    const moves = playAgainst(tidemanChieruzzi, opp, { rounds: 12, matchLength: 200 })
    expect(moves[2]).toBe(D) // move 3
    expect(moves[3]).toBe(C) // move 4
    expect(moves[6]).toBe(D) // move 7
    expect(moves[7]).toBe(D) // move 8
    expect(moves[8]).toBe(C) // move 9
  })
})
