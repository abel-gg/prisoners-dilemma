import { FIRST_TOURNAMENT_PUBLISHED, TOURNAMENT_SETUP } from '../data/historical'
import { FIRST_TOURNAMENT } from '../strategies/registry'
import type { TournamentResult } from './tournament'

/** Facts about a tournament result. Rendering them as prose is the content layer's job. */
export type Observation =
  | { kind: 'winner'; id: string; score: number; nice: boolean }
  | { kind: 'top8Nice'; niceCount: number; firstNotNice?: { id: string; rank: number } }
  | { kind: 'vsPublished'; titForTatRank: number; sameRankCount: number; total: number }

/** True when the run used exactly the 1980 setup (same entries, rounds and repetitions). */
export function isOriginalSetup(r: TournamentResult): boolean {
  const original = new Set(FIRST_TOURNAMENT.map((s) => s.meta.id))
  return (
    r.params.rounds === TOURNAMENT_SETUP.rounds &&
    r.params.repetitions === TOURNAMENT_SETUP.repetitions &&
    r.ids.length === original.size &&
    r.ids.every((id) => original.has(id))
  )
}

/** Observations that hold for any result, without assuming who wins. */
export function deriveObservations(r: TournamentResult): Observation[] {
  const isNice = (id: string) => r.nice[r.ids.indexOf(id)]
  const obs: Observation[] = []

  const winner = r.ranking[0]
  obs.push({ kind: 'winner', id: winner.id, score: winner.score, nice: isNice(winner.id) })

  if (r.ranking.length >= 8) {
    const niceCount = r.ranking.slice(0, 8).filter((e) => isNice(e.id)).length
    const firstNotNice = r.ranking.find((e) => !isNice(e.id))
    obs.push({
      kind: 'top8Nice',
      niceCount,
      firstNotNice: firstNotNice && { id: firstNotNice.id, rank: firstNotNice.rank },
    })
  }

  if (isOriginalSetup(r)) {
    const published = new Map(FIRST_TOURNAMENT_PUBLISHED.map((e) => [e.id, e.rank]))
    obs.push({
      kind: 'vsPublished',
      titForTatRank: r.ranking.find((e) => e.id === 'tit-for-tat')!.rank,
      sameRankCount: r.ranking.filter((e) => published.get(e.id) === e.rank).length,
      total: r.ranking.length,
    })
  }

  return obs
}
