import { describe, expect, test } from 'vitest'
import { EXTRAS, FIRST_TOURNAMENT, getStrategy } from './registry'
import { FIRST_TOURNAMENT_PUBLISHED, TOURNAMENT_SETUP } from '../data/historical'
import { playMatch } from '../engine/match'

const ALL = [...FIRST_TOURNAMENT, ...EXTRAS]

describe('registry', () => {
  test('the first tournament has 15 strategies (14 entries plus Random)', () => {
    expect(FIRST_TOURNAMENT).toHaveLength(15)
    expect(FIRST_TOURNAMENT.every((s) => s.meta.tournament === 'first')).toBe(true)
    expect(EXTRAS.every((s) => s.meta.tournament === 'extra')).toBe(true)
  })

  test('ids are unique', () => {
    const ids = ALL.map((s) => s.meta.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  test('getStrategy finds by id and throws on an unknown one', () => {
    expect(getStrategy('tit-for-tat').meta.id).toBe('tit-for-tat')
    expect(() => getStrategy('nope')).toThrow()
  })
})

describe('historical data', () => {
  test('every published entry maps to a strategy and ranks run from 1 to 15', () => {
    const ids = new Set(FIRST_TOURNAMENT.map((s) => s.meta.id))
    expect(FIRST_TOURNAMENT_PUBLISHED.every((e) => ids.has(e.id))).toBe(true)
    expect(FIRST_TOURNAMENT_PUBLISHED.map((e) => e.rank).sort((a, b) => a - b)).toEqual(
      Array.from({ length: 15 }, (_, i) => i + 1),
    )
  })

  test('FIRST_TOURNAMENT follows the published ranking order', () => {
    const byRank = [...FIRST_TOURNAMENT_PUBLISHED].sort((a, b) => a.rank - b.rank).map((e) => e.id)
    expect(FIRST_TOURNAMENT.map((s) => s.meta.id)).toEqual(byRank)
  })

  test('every historical figure cites its source', () => {
    expect(FIRST_TOURNAMENT_PUBLISHED.every((e) => e.source.full.trim().length > 0)).toBe(true)
    expect(TOURNAMENT_SETUP.source.full.trim().length).toBeGreaterThan(0)
  })

  test('original tournament parameters', () => {
    expect(TOURNAMENT_SETUP.rounds).toBe(200)
    expect(TOURNAMENT_SETUP.repetitions).toBe(5)
    expect(TOURNAMENT_SETUP.payoffs).toEqual({ R: 3, T: 5, P: 1, S: 0 })
  })
})

describe('robustness in short and long matches', () => {
  test.each([1, 2, 3, 60])('round robin with %i moves: no errors and only C or D', (rounds) => {
    for (const a of ALL) {
      for (const b of ALL) {
        const r = playMatch(a, b, { rounds, seedA: 1, seedB: 2 })
        expect(r.movesA).toHaveLength(rounds)
        expect([...r.movesA, ...r.movesB].every((m) => m === 'C' || m === 'D')).toBe(true)
      }
    }
  })
})
