import { describe, expect, test } from 'vitest'
import { normalizeParams, runTournament } from './tournament'
import { FIRST_TOURNAMENT } from '../strategies/registry'

const base = { rounds: 200, repetitions: 1, seed: 1980 }

describe('runTournament', () => {
  test('TFT, ALL-D y ALL-C: medias 466,33 / 468 / 400 y gana ALL-D', () => {
    const r = runTournament({ ...base, strategyIds: ['tit-for-tat', 'all-d', 'all-c'] })
    const scoreOf = (id: string) => r.ranking.find((e) => e.id === id)!.score
    expect(scoreOf('tit-for-tat')).toBeCloseTo(466.33, 2)
    expect(scoreOf('all-d')).toBeCloseTo(468, 2)
    expect(scoreOf('all-c')).toBeCloseTo(400, 2)
    expect(r.ranking[0].id).toBe('all-d')
    expect(r.ranking.map((e) => e.rank)).toEqual([1, 2, 3])
  })

  test('la matriz guarda la media de i contra j por partida', () => {
    const r = runTournament({ ...base, strategyIds: ['tit-for-tat', 'all-d'] })
    const i = r.ids.indexOf('tit-for-tat')
    const j = r.ids.indexOf('all-d')
    expect(r.matrix[i][j]).toBe(199)
    expect(r.matrix[j][i]).toBe(204)
    expect(r.matrix[i][i]).toBe(600)
  })

  test('misma semilla, mismo resultado', () => {
    const p = { ...base, repetitions: 2, strategyIds: FIRST_TOURNAMENT.map((s) => s.meta.id) }
    expect(runTournament(p).matrix).toEqual(runTournament(p).matrix)
  })

  test('Random contra TFT da lo mismo con o sin Davis en la selección', () => {
    const a = runTournament({ ...base, strategyIds: ['random', 'tit-for-tat'] })
    const b = runTournament({ ...base, strategyIds: ['random', 'davis', 'tit-for-tat'] })
    expect(a.sampleMatch('random', 'tit-for-tat')).toEqual(b.sampleMatch('random', 'tit-for-tat'))
    const cell = (r: typeof a) => r.matrix[r.ids.indexOf('random')][r.ids.indexOf('tit-for-tat')]
    expect(cell(a)).toBe(cell(b))
  })

  test('sampleMatch reproduce el duelo desde el punto de vista pedido', () => {
    const r = runTournament({ ...base, strategyIds: ['tit-for-tat', 'all-d'] })
    const m = r.sampleMatch('all-d', 'tit-for-tat')
    expect(m.scoreA).toBe(204)
    expect(m.movesA.every((x) => x === 'D')).toBe(true)
  })

  test('señala qué estrategias son amables (nunca traicionan primero)', () => {
    const r = runTournament({ ...base, strategyIds: ['tit-for-tat', 'all-d', 'all-c'] })
    expect(r.nice[r.ids.indexOf('tit-for-tat')]).toBe(true)
    expect(r.nice[r.ids.indexOf('all-c')]).toBe(true)
    expect(r.nice[r.ids.indexOf('all-d')]).toBe(false)
  })

  test('sin estrategias lanza un error claro', () => {
    expect(() => runTournament({ ...base, strategyIds: [] })).toThrow(
      'Selecciona al menos una estrategia',
    )
  })
})

describe('normalizeParams', () => {
  test('valores por defecto', () => {
    const p = normalizeParams({})
    expect(p.rounds).toBe(200)
    expect(p.repetitions).toBe(5)
    expect(p.seed).toBe(1980)
    expect(p.strategyIds).toEqual(FIRST_TOURNAMENT.map((s) => s.meta.id))
  })

  test('rondas: vacío, 0, enorme y decimal', () => {
    expect(normalizeParams({ rounds: '' }).rounds).toBe(200)
    expect(normalizeParams({ rounds: 0 }).rounds).toBe(1)
    expect(normalizeParams({ rounds: 100000 }).rounds).toBe(1000)
    expect(normalizeParams({ rounds: 12.7 }).rounds).toBe(12)
    expect(normalizeParams({ rounds: 'abc' }).rounds).toBe(200)
  })

  test('repeticiones entre 1 y 20', () => {
    expect(normalizeParams({ repetitions: 0 }).repetitions).toBe(1)
    expect(normalizeParams({ repetitions: 50 }).repetitions).toBe(20)
  })

  test('semilla entera no negativa', () => {
    expect(normalizeParams({ seed: -3 }).seed).toBe(0)
    expect(normalizeParams({ seed: 7.9 }).seed).toBe(7)
  })

  test('descarta identificadores desconocidos', () => {
    expect(normalizeParams({ strategyIds: ['tit-for-tat', 'nope'] }).strategyIds).toEqual([
      'tit-for-tat',
    ])
  })
})
