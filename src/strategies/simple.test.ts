import { describe, expect, test } from 'vitest'
import { playAgainst } from './testing'
import { titForTat } from './titForTat'
import { grudger } from './grudger'
import { davis } from './davis'
import { titForTwoTats } from './titForTwoTats'
import { random } from './random'
import { allC } from './allC'
import { allD } from './allD'
import type { Action } from '../engine/types'

const C: Action = 'C'
const D: Action = 'D'

describe('Tit for Tat', () => {
  test('cooperates first, then copies the opponent', () => {
    expect(playAgainst(titForTat, [C, D, D, C, C], { rounds: 5 })).toEqual([C, C, D, D, C])
  })
})

describe('Friedman (Grudger)', () => {
  test('after the first opponent defection, always defects', () => {
    expect(playAgainst(grudger, [C, D, C, C], { rounds: 4 })).toEqual([C, C, D, D])
  })
})

describe('Davis', () => {
  test('cooperates for 10 moves, then punishes any past defection', () => {
    const opp: Action[] = Array.from({ length: 30 }, (_, i) => (i === 2 ? D : C))
    const moves = playAgainst(davis, opp, { rounds: 30 })
    expect(moves.slice(0, 10).every((m) => m === C)).toBe(true)
    expect(moves.slice(10).every((m) => m === D)).toBe(true)
  })

  test('always cooperates against an always-cooperating opponent', () => {
    expect(playAgainst(davis, [C], { rounds: 50 }).every((m) => m === C)).toBe(true)
  })
})

describe('Tit for Two Tats', () => {
  test('defects only after two consecutive opponent defections', () => {
    expect(playAgainst(titForTwoTats, [D, C, D, D, C, C], { rounds: 6 })).toEqual([
      C,
      C,
      C,
      C,
      D,
      C,
    ])
  })
})

describe('Random', () => {
  test('cooperates about half the time', () => {
    const moves = playAgainst(random, [C], { rounds: 10_000, seed: 123 })
    const rate = moves.filter((m) => m === C).length / moves.length
    expect(rate).toBeGreaterThan(0.48)
    expect(rate).toBeLessThan(0.52)
  })
})

describe('ALL-C and ALL-D', () => {
  test('always cooperate or always defect', () => {
    expect(playAgainst(allC, [D], { rounds: 5 })).toEqual([C, C, C, C, C])
    expect(playAgainst(allD, [C], { rounds: 5 })).toEqual([D, D, D, D, D])
  })
})
