import { describe, expect, test } from 'vitest'
import { EXTRAS, FIRST_TOURNAMENT, getStrategy } from './registry'
import { FIRST_TOURNAMENT_PUBLISHED, TOURNAMENT_SETUP } from '../data/historical'
import { playMatch } from '../engine/match'

const ALL = [...FIRST_TOURNAMENT, ...EXTRAS]

describe('registro', () => {
  test('el primer torneo tiene 15 estrategias (14 participantes y Random)', () => {
    expect(FIRST_TOURNAMENT).toHaveLength(15)
    expect(FIRST_TOURNAMENT.every((s) => s.meta.tournament === 'first')).toBe(true)
    expect(EXTRAS.every((s) => s.meta.tournament === 'extra')).toBe(true)
  })

  test('los identificadores son únicos', () => {
    const ids = ALL.map((s) => s.meta.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  test('toda estrategia reconstruida explica sus supuestos', () => {
    for (const s of ALL.filter((s) => s.meta.fidelity === 'reconstruida')) {
      expect(s.meta.notes?.trim()).toBeTruthy()
    }
  })

  test('getStrategy encuentra por id y falla con uno desconocido', () => {
    expect(getStrategy('tit-for-tat').meta.name).toBe('Tit for Tat')
    expect(() => getStrategy('nope')).toThrow()
  })
})

describe('datos históricos', () => {
  test('cada entrada publicada corresponde a una estrategia y los puestos van de 1 a 15', () => {
    const ids = new Set(FIRST_TOURNAMENT.map((s) => s.meta.id))
    expect(FIRST_TOURNAMENT_PUBLISHED.every((e) => ids.has(e.id))).toBe(true)
    expect(FIRST_TOURNAMENT_PUBLISHED.map((e) => e.rank).sort((a, b) => a - b)).toEqual(
      Array.from({ length: 15 }, (_, i) => i + 1),
    )
  })

  test('FIRST_TOURNAMENT sigue el orden de la clasificación publicada', () => {
    const byRank = [...FIRST_TOURNAMENT_PUBLISHED].sort((a, b) => a.rank - b.rank).map((e) => e.id)
    expect(FIRST_TOURNAMENT.map((s) => s.meta.id)).toEqual(byRank)
  })

  test('todo dato histórico cita su fuente', () => {
    expect(FIRST_TOURNAMENT_PUBLISHED.every((e) => e.source.full.trim().length > 0)).toBe(true)
    expect(TOURNAMENT_SETUP.source.full.trim().length).toBeGreaterThan(0)
  })

  test('parámetros del torneo original', () => {
    expect(TOURNAMENT_SETUP.rounds).toBe(200)
    expect(TOURNAMENT_SETUP.repetitions).toBe(5)
    expect(TOURNAMENT_SETUP.payoffs).toEqual({ R: 3, T: 5, P: 1, S: 0 })
  })
})

describe('robustez en partidas cortas y largas', () => {
  test.each([1, 2, 3, 60])(
    'todas contra todas con %i jugadas: sin errores y solo C o D',
    (rounds) => {
      for (const a of ALL) {
        for (const b of ALL) {
          const r = playMatch(a, b, { rounds, seedA: 1, seedB: 2 })
          expect(r.movesA).toHaveLength(rounds)
          expect([...r.movesA, ...r.movesB].every((m) => m === 'C' || m === 'D')).toBe(true)
        }
      }
    },
  )
})
