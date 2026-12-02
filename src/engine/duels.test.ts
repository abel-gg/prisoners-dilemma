import { expect, test } from 'vitest'
import { duelRecord } from './duels'
import { runTournament } from './tournament'

const base = { rounds: 200, repetitions: 1, seed: 1 }

test('counts the opponents a strategy outscores, ties and losses (excluding itself)', () => {
  const r = runTournament({ ...base, strategyIds: ['tit-for-tat', 'all-d', 'all-c'] })
  expect(duelRecord(r, 'all-d')).toEqual({ wins: 2, ties: 0, losses: 0 })
  expect(duelRecord(r, 'all-c')).toEqual({ wins: 0, ties: 1, losses: 1 })
})

test('Tit for Tat never outscores an opponent', () => {
  const r = runTournament({
    ...base,
    strategyIds: ['tit-for-tat', 'all-d', 'all-c', 'joss', 'random', 'friedman'],
  })
  expect(duelRecord(r, 'tit-for-tat').wins).toBe(0)
})
