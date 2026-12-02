import { describe, expect, test } from 'vitest'
import { playAgainst } from './testing'
import { feld, feldCoopProbability } from './feld'
import { grofman } from './grofman'
import { joss } from './joss'
import { tullock } from './tullock'
import { anonymous } from './anonymous'
import { graaskamp } from './graaskamp'
import type { Action, StrategyDef } from '../engine/types'
import { createRng } from '../engine/rng'
import { AXELROD_PAYOFFS } from '../engine/payoffs'

const C: Action = 'C'
const D: Action = 'D'
const rate = (moves: Action[]) => moves.filter((m) => m === C).length / moves.length

describe('Feld', () => {
  test('cooperation probability decays linearly from 1 to 0.5 over 200 moves', () => {
    expect(feldCoopProbability(0)).toBe(1)
    expect(feldCoopProbability(1)).toBeCloseTo(0.9975, 10)
    expect(feldCoopProbability(200)).toBeCloseTo(0.5, 10)
    expect(feldCoopProbability(300)).toBe(0.5)
  })

  test('always defects after an opponent defection', () => {
    const moves = playAgainst(feld, [D], { rounds: 100 })
    expect(moves[0]).toBe(C)
    expect(moves.slice(1).every((m) => m === D)).toBe(true)
  })
})

describe('Grofman', () => {
  test('vs ALL-C always cooperates', () => {
    expect(playAgainst(grofman, [C], { rounds: 200 }).every((m) => m === C)).toBe(true)
  })

  test('when the last moves differ, cooperates with probability 2/7', () => {
    const rng = createRng(99)
    let cooperations = 0
    const n = 10_000
    for (let i = 0; i < n; i++) {
      const player = grofman.create()
      const move = player.decide({
        own: ['C'],
        opp: ['D'],
        matchLength: 200,
        rng,
        payoffs: AXELROD_PAYOFFS,
      })
      if (move === 'C') cooperations++
    }
    expect(cooperations / n).toBeGreaterThan(0.26)
    expect(cooperations / n).toBeLessThan(0.31)
  })
})

describe('Joss', () => {
  test('vs ALL-D: C, then always D', () => {
    const moves = playAgainst(joss, [D], { rounds: 50 })
    expect(moves[0]).toBe(C)
    expect(moves.slice(1).every((m) => m === D)).toBe(true)
  })

  test('vs ALL-C cooperates about 90% of the time', () => {
    const r = rate(playAgainst(joss, [C], { rounds: 10_000, seed: 5 }))
    expect(r).toBeGreaterThan(0.88)
    expect(r).toBeLessThan(0.92)
  })
})

describe('Tullock', () => {
  test('vs ALL-D: cooperates for 11 moves, then always defects', () => {
    const moves = playAgainst(tullock, [D], { rounds: 100 })
    expect(moves.slice(0, 11).every((m) => m === C)).toBe(true)
    expect(moves.slice(11).every((m) => m === D)).toBe(true)
  })

  test('vs ALL-C cooperates about 90% of the time after move 11', () => {
    const r = rate(playAgainst(tullock, [C], { rounds: 2000, seed: 8 }).slice(11))
    expect(r).toBeGreaterThan(0.88)
    expect(r).toBeLessThan(0.92)
  })
})

describe('Anonymous', () => {
  test('cooperates about half the time', () => {
    const r = rate(playAgainst(anonymous, [C], { rounds: 10_000, seed: 21 }))
    expect(r).toBeGreaterThan(0.47)
    expect(r).toBeLessThan(0.53)
  })
})

describe('Graaskamp', () => {
  test('vs ALL-C: the first 56 moves are C except move 51', () => {
    const moves = playAgainst(graaskamp, [C], { rounds: 200 })
    const expected = Array.from({ length: 56 }, (_, i) => (i === 50 ? D : C))
    expect(moves.slice(0, 56)).toEqual(expected)
  })

  test('treats an alternating opponent as random and defects on moves 57 to 200', () => {
    const opp: Action[] = Array.from({ length: 200 }, (_, i) => (i % 2 ? D : C))
    const moves = playAgainst(graaskamp, opp, { rounds: 200 })
    expect(moves.slice(56).every((m) => m === D)).toBe(true)
  })
})

describe('reproducibility', () => {
  const all: StrategyDef[] = [feld, grofman, joss, tullock, anonymous, graaskamp]
  test.each(all.map((s) => [s.meta.id, s] as const))('%s: same seed, same sequence', (_, s) => {
    const opp: Action[] = Array.from({ length: 200 }, (_, i) => (i % 3 ? C : D))
    expect(playAgainst(s, opp, { rounds: 200, seed: 77 })).toEqual(
      playAgainst(s, opp, { rounds: 200, seed: 77 }),
    )
  })
})
