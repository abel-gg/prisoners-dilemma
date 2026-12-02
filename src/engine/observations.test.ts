import { expect, test } from 'vitest'
import { deriveObservations } from './observations'
import { runTournament } from './tournament'
import { FIRST_TOURNAMENT } from '../strategies/registry'

const firstIds = FIRST_TOURNAMENT.map((s) => s.meta.id)

test('reports the winner and whether it is nice', () => {
  const r = runTournament({
    rounds: 200,
    repetitions: 1,
    seed: 1,
    strategyIds: ['tit-for-tat', 'all-d', 'all-c'],
  })
  expect(deriveObservations(r)).toContainEqual({
    kind: 'winner',
    id: 'all-d',
    score: 468,
    nice: false,
  })
})

test('with at least 8 entries, counts the nice strategies in the top 8', () => {
  const r = runTournament({ rounds: 200, repetitions: 1, seed: 1, strategyIds: firstIds })
  const top8 = deriveObservations(r).find((o) => o.kind === 'top8Nice')
  expect(top8).toBeDefined()
  if (top8?.kind === 'top8Nice') {
    expect(top8.niceCount).toBeGreaterThanOrEqual(0)
    expect(top8.niceCount).toBeLessThanOrEqual(8)
  }
})

test('with fewer than 8 entries, there is no top-8 observation', () => {
  const r = runTournament({
    rounds: 200,
    repetitions: 1,
    seed: 1,
    strategyIds: ['tit-for-tat', 'all-d'],
  })
  expect(deriveObservations(r).some((o) => o.kind === 'top8Nice')).toBe(false)
})

test('with the 1980 setup, compares against the published ranking', () => {
  const r = runTournament({ rounds: 200, repetitions: 5, seed: 1980, strategyIds: firstIds })
  const vs = deriveObservations(r).find((o) => o.kind === 'vsPublished')
  expect(vs).toMatchObject({ kind: 'vsPublished', total: 15 })
})

test('with other parameters, does not compare against the published ranking', () => {
  const r = runTournament({ rounds: 100, repetitions: 5, seed: 1980, strategyIds: firstIds })
  expect(deriveObservations(r).some((o) => o.kind === 'vsPublished')).toBe(false)
})
