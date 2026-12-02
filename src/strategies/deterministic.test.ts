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
  test('la represalia se alarga una jugada cada vez', () => {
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
  test('nydeggerScore pondera las tres últimas jugadas con 16, 4 y 1', () => {
    expect(nydeggerScore([C, C, C], [C, C, D])).toBe(32)
    expect(nydeggerScore([D, C, C], [C, C, C])).toBe(1)
    expect(nydeggerScore([D, D, D], [D, D, D])).toBe(63)
  })

  test('en la jugada 3 traiciona si el rival abrió con D, C', () => {
    expect(playAgainst(nydegger, [D, C, C], { rounds: 3 })[2]).toBe(D)
  })

  test('contra ALL-D: C, D, D y después coopera (A = 62, 47, 43, 42 no están en la lista)', () => {
    expect(playAgainst(nydegger, [D], { rounds: 8 })).toEqual([C, D, D, C, C, C, C, C])
  })
})

describe('Downing (original)', () => {
  test('contra ALL-C abre con D, D, C, D, D', () => {
    expect(playAgainst(downing, [C], { rounds: 5 })).toEqual([D, D, C, D, D])
  })
})

describe('Downing revisado', () => {
  test('contra ALL-C coopera siempre', () => {
    expect(playAgainst(revisedDowning, [C], { rounds: 50 }).every((m) => m === C)).toBe(true)
  })

  test('contra ALL-D: C, C y después D siempre', () => {
    const moves = playAgainst(revisedDowning, [D], { rounds: 50 })
    expect(moves.slice(0, 5)).toEqual([C, C, D, D, D])
    expect(moves.slice(2).every((m) => m === D)).toBe(true)
  })
})

describe('Stein y Rapoport', () => {
  test('contra ALL-C coopera hasta las dos últimas jugadas', () => {
    const moves = playAgainst(steinRapoport, [C], { rounds: 200 })
    expect(moves.slice(0, 198).every((m) => m === C)).toBe(true)
    expect(moves.slice(198)).toEqual([D, D])
  })

  test('contra un rival alterno lo detecta como aleatorio y traiciona de la 15 a la 30', () => {
    const moves = playAgainst(steinRapoport, alternating(200), { rounds: 200 })
    expect(moves.slice(14, 30).every((m) => m === D)).toBe(true)
  })
})
