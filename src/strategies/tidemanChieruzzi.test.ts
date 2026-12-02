import { describe, expect, test } from 'vitest'
import { playAgainst } from './testing'
import { freshStartAllowed, tidemanChieruzzi } from './tidemanChieruzzi'
import type { Action } from '../engine/types'

const C: Action = 'C'
const D: Action = 'D'

describe('freshStartAllowed', () => {
  // N = 100: media 50, desviación típica 5, límites a 3σ: 35 y 65.
  const base = {
    currentRound: 120,
    lastFreshStart: 0,
    scoreDiff: 10,
    matchLength: 200,
    oppLastMove: C,
    rememberedDefections: 35,
    oppMovesSoFar: 100,
  }

  test('se permite en el límite inferior de 3σ', () => {
    expect(freshStartAllowed(base)).toBe(true)
  })
  test('no se permite dentro de los límites', () => {
    expect(freshStartAllowed({ ...base, rememberedDefections: 36 })).toBe(false)
  })
  test('se permite en el límite superior de 3σ', () => {
    expect(freshStartAllowed({ ...base, rememberedDefections: 65 })).toBe(true)
  })
  test('exige ir 10 puntos por delante', () => {
    expect(freshStartAllowed({ ...base, scoreDiff: 9 })).toBe(false)
  })
  test('exige que queden al menos 10 jugadas', () => {
    expect(freshStartAllowed({ ...base, matchLength: 129 })).toBe(false)
  })
  test('exige 20 jugadas desde el último nuevo comienzo', () => {
    expect(freshStartAllowed({ ...base, lastFreshStart: 101 })).toBe(false)
  })
  test('exige que el rival acabe de cooperar', () => {
    expect(freshStartAllowed({ ...base, oppLastMove: D })).toBe(false)
  })
})

describe('Tideman y Chieruzzi', () => {
  test('contra ALL-C coopera hasta las dos últimas jugadas', () => {
    const moves = playAgainst(tidemanChieruzzi, [C], { rounds: 200 })
    expect(moves.slice(0, 198).every((m) => m === C)).toBe(true)
    expect(moves.slice(198)).toEqual([D, D])
  })

  test('contra ALL-D coopera en la primera y traiciona en todas las demás', () => {
    const moves = playAgainst(tidemanChieruzzi, [D], { rounds: 200 })
    expect(moves[0]).toBe(C)
    expect(moves.slice(1).every((m) => m === D)).toBe(true)
  })

  test('la represalia se alarga una jugada con cada traición', () => {
    const opp: Action[] = Array.from({ length: 12 }, (_, i) => (i === 1 || i === 5 ? D : C))
    const moves = playAgainst(tidemanChieruzzi, opp, { rounds: 12, matchLength: 200 })
    expect(moves[2]).toBe(D) // jugada 3
    expect(moves[3]).toBe(C) // jugada 4
    expect(moves[6]).toBe(D) // jugada 7
    expect(moves[7]).toBe(D) // jugada 8
    expect(moves[8]).toBe(C) // jugada 9
  })
})
