import { expect, test } from 'vitest'
import { playMatch } from './match'
import { titForTat } from '../strategies/titForTat'
import { allC } from '../strategies/allC'
import { allD } from '../strategies/allD'

const opts = { rounds: 200, seedA: 1, seedB: 2 }

test('TFT vs ALL-D: 199 to 204', () => {
  const r = playMatch(titForTat, allD, opts)
  expect(r.scoreA).toBe(199)
  expect(r.scoreB).toBe(204)
})

test('TFT vs TFT: 600 each', () => {
  const r = playMatch(titForTat, titForTat, opts)
  expect(r.scoreA).toBe(600)
  expect(r.scoreB).toBe(600)
})

test('ALL-C vs ALL-D: 0 to 1000', () => {
  const r = playMatch(allC, allD, opts)
  expect(r.scoreA).toBe(0)
  expect(r.scoreB).toBe(1000)
})

test('plays exactly the requested number of rounds', () => {
  const r = playMatch(titForTat, allD, { ...opts, rounds: 37 })
  expect(r.movesA).toHaveLength(37)
  expect(r.movesB).toHaveLength(37)
})
