import { expect, test } from 'vitest'
import { deriveObservations } from './observations'
import { runTournament } from './tournament'
import { FIRST_TOURNAMENT } from '../strategies/registry'

test('identifica a la ganadora y dice si es amable', () => {
  const r = runTournament({
    rounds: 200,
    repetitions: 1,
    seed: 1,
    strategyIds: ['tit-for-tat', 'all-d', 'all-c'],
  })
  const obs = deriveObservations(r)
  const winner = obs.find((o) => o.id === 'winner')!
  expect(winner.text).toContain('Siempre traiciona (ALL-D)')
  expect(winner.text).toContain('no es amable')
})

test('con el torneo completo comenta cuántas de las 8 primeras son amables', () => {
  const r = runTournament({
    rounds: 200,
    repetitions: 1,
    seed: 1,
    strategyIds: FIRST_TOURNAMENT.map((s) => s.meta.id),
  })
  const obs = deriveObservations(r)
  expect(obs.find((o) => o.id === 'top8-nice')).toBeDefined()
  expect(obs.every((o) => o.text.trim().length > 0)).toBe(true)
})

test('con los parámetros de 1980 compara con la clasificación publicada', () => {
  const r = runTournament({
    rounds: 200,
    repetitions: 5,
    seed: 1980,
    strategyIds: FIRST_TOURNAMENT.map((s) => s.meta.id),
  })
  const obs = deriveObservations(r)
  expect(obs.find((o) => o.id === 'vs-published')?.text).toContain('Tit for Tat')
})
