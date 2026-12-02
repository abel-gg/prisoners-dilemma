import { FIRST_TOURNAMENT, getStrategy } from '../strategies/registry'
import { playMatch, type MatchResult } from './match'
import { deriveSeed } from './rng'
import type { Action } from './types'

export interface TournamentParams {
  rounds: number
  repetitions: number
  seed: number
  strategyIds: string[]
}

export const DEFAULT_PARAMS: TournamentParams = {
  rounds: 200,
  repetitions: 5,
  seed: 1980,
  strategyIds: FIRST_TOURNAMENT.map((s) => s.meta.id),
}

export const LIMITS = { rounds: [1, 1000], repetitions: [1, 20] } as const

function toInt(value: unknown, fallback: number): number {
  if (value === '' || value === null || value === undefined) return fallback
  const n = Number(value)
  return Number.isFinite(n) ? Math.trunc(n) : fallback
}

const clamp = (n: number, [lo, hi]: readonly [number, number]) => Math.min(hi, Math.max(lo, n))

/** Convierte lo que llegue de la interfaz en parámetros válidos. */
export function normalizeParams(
  p: Partial<Record<keyof TournamentParams, unknown>>,
): TournamentParams {
  const ids = Array.isArray(p.strategyIds)
    ? p.strategyIds.filter((id): id is string => {
        if (typeof id !== 'string') return false
        try {
          getStrategy(id)
          return true
        } catch {
          return false
        }
      })
    : DEFAULT_PARAMS.strategyIds
  return {
    rounds: clamp(toInt(p.rounds, DEFAULT_PARAMS.rounds), LIMITS.rounds),
    repetitions: clamp(toInt(p.repetitions, DEFAULT_PARAMS.repetitions), LIMITS.repetitions),
    seed: clamp(toInt(p.seed, DEFAULT_PARAMS.seed), [0, 2 ** 32 - 1]),
    strategyIds: ids,
  }
}

export interface RankingEntry {
  id: string
  score: number
  rank: number
}

export interface TournamentResult {
  params: TournamentParams
  ids: string[]
  /** matrix[i][j] = puntuación media de i contra j por partida. */
  matrix: number[][]
  /** nice[i]: la estrategia i nunca traicionó antes que su rival (sin contar las dos últimas jugadas). */
  nice: boolean[]
  ranking: RankingEntry[]
  /** Reproduce un duelo concreto, visto desde la estrategia a. */
  sampleMatch(a: string, b: string, repetition?: number): MatchResult
}

/** Semillas de un duelo: dependen solo de la semilla, la repetición y los dos ids. */
function seedsFor(seed: number, repetition: number, a: string, b: string) {
  const [first, second] = a <= b ? [a, b] : [b, a]
  const seedFirst = deriveSeed(seed, repetition, first, second, 'A')
  const seedSecond = deriveSeed(seed, repetition, first, second, 'B')
  return a <= b ? { seedA: seedFirst, seedB: seedSecond } : { seedA: seedSecond, seedB: seedFirst }
}

/** Primera jugada en la que se traiciona, o Infinity. */
function firstDefection(moves: Action[], limit: number): number {
  for (let t = 0; t < limit; t++) if (moves[t] === 'D') return t
  return Infinity
}

export function runTournament(params: TournamentParams): TournamentResult {
  const { rounds, repetitions, seed, strategyIds: ids } = params
  if (ids.length === 0) throw new Error('Selecciona al menos una estrategia')
  const defs = ids.map(getStrategy)
  const n = ids.length
  const matrix = Array.from({ length: n }, () => new Array<number>(n).fill(0))
  const nice = new Array<boolean>(n).fill(true)
  // Las defecciones finales programadas (Tideman y Chieruzzi, Stein y Rapoport) no cuentan.
  const niceWindow = rounds > 2 ? rounds - 2 : rounds

  const play = (a: string, b: string, repetition: number) =>
    playMatch(getStrategy(a), getStrategy(b), { rounds, ...seedsFor(seed, repetition, a, b) })

  for (let rep = 0; rep < repetitions; rep++) {
    for (let i = 0; i < n; i++) {
      for (let j = i; j < n; j++) {
        const r = play(defs[i].meta.id, defs[j].meta.id, rep)
        const fa = firstDefection(r.movesA, niceWindow)
        const fb = firstDefection(r.movesB, niceWindow)
        if (fa !== Infinity && fa <= fb) nice[i] = false
        if (fb !== Infinity && fb <= fa) nice[j] = false
        if (i === j) {
          matrix[i][i] += (r.scoreA + r.scoreB) / 2
        } else {
          matrix[i][j] += r.scoreA
          matrix[j][i] += r.scoreB
        }
      }
    }
  }

  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) matrix[i][j] /= repetitions

  const scores = matrix.map((row) => row.reduce((a, b) => a + b, 0) / n)
  const order = ids.map((id, i) => ({ id, score: scores[i] })).sort((a, b) => b.score - a.score)
  const ranking = order.map((e, k) => ({ ...e, rank: k + 1 }))

  return {
    params,
    ids,
    matrix,
    nice,
    ranking,
    sampleMatch: (a, b, repetition = 0) => play(a, b, repetition),
  }
}
