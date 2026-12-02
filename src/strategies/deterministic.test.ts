import { describe, expect, test } from 'vitest'
import { playAgainst } from './testing'
import { shubik } from './shubik'
import { nydegger, nydeggerScore } from './nydegger'
import { downing } from './downing'
import { revisedDowning } from './revisedDowning'
import { steinRapoport } from './steinRapoport'
import type { Action } from '../engine/types'

const C: Action = 'C'
const D: Action = 'D'
const alternating = (n: number): Action[] => Array.from({ length: n }, (_, i) => (i % 2 ? D : C))

describe('Shubik', () => {
  test('each retaliation run is one move longer', () => {
    expect(playAgainst(shubik, [C, D, C, C, D, C, C, C], { rounds: 8 })).toEqual([
      C,
      C,
      D,
      C,
      C,
      D,
      D,
      C,
    ])
  })
})

describe('Nydegger', () => {
  test('nydeggerScore weights the last three rounds by 16, 4 and 1', () => {
    expect(nydeggerScore([C, C, C], [C, C, D])).toBe(32)
    expect(nydeggerScore([D, C, C], [C, C, C])).toBe(1)
    expect(nydeggerScore([D, D, D], [D, D, D])).toBe(63)
  })

  test('defects on move 3 if the opponent opened D, C', () => {
    expect(playAgainst(nydegger, [D, C, C], { rounds: 3 })[2]).toBe(D)
  })

  test('vs ALL-D: C, D, D, then cooperates (A = 62, 47, 43, 42 are not in the list)', () => {
    expect(playAgainst(nydegger, [D], { rounds: 8 })).toEqual([C, D, D, C, C, C, C, C])
  })
})

describe('Downing (original)', () => {
  test('vs ALL-C opens D, D, C, D, D', () => {
    expect(playAgainst(downing, [C], { rounds: 5 })).toEqual([D, D, C, D, D])
  })
})

describe('Revised Downing', () => {
  test('vs ALL-C always cooperates', () => {
    expect(playAgainst(revisedDowning, [C], { rounds: 50 }).every((m) => m === C)).toBe(true)
  })

  test('vs ALL-D: C, C, then always D', () => {
    const moves = playAgainst(revisedDowning, [D], { rounds: 50 })
    expect(moves.slice(0, 5)).toEqual([C, C, D, D, D])
    expect(moves.slice(2).every((m) => m === D)).toBe(true)
  })
})

describe('Stein & Rapoport', () => {
  test('vs ALL-C cooperates until the last two moves', () => {
    const moves = playAgainst(steinRapoport, [C], { rounds: 200 })
    expect(moves.slice(0, 198).every((m) => m === C)).toBe(true)
    expect(moves.slice(198)).toEqual([D, D])
  })

  test('detects an alternating opponent as random and defects on moves 15 to 30', () => {
    const moves = playAgainst(steinRapoport, alternating(200), { rounds: 200 })
    expect(moves.slice(14, 30).every((m) => m === D)).toBe(true)
  })
})
