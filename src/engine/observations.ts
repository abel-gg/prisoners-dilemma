import { FIRST_TOURNAMENT_PUBLISHED, TOURNAMENT_SETUP } from '../data/historical'
import { FIRST_TOURNAMENT, getStrategy } from '../strategies/registry'
import type { TournamentResult } from './tournament'

export interface Observation {
  id: string
  text: string
}

const fmt = (x: number) => x.toLocaleString('es-ES', { maximumFractionDigits: 1 })
const nameOf = (id: string) => getStrategy(id).meta.name

/** ¿Se ha jugado exactamente el torneo de 1980 (mismas estrategias, rondas y repeticiones)? */
export function isOriginalSetup(r: TournamentResult): boolean {
  const original = new Set(FIRST_TOURNAMENT.map((s) => s.meta.id))
  return (
    r.params.rounds === TOURNAMENT_SETUP.rounds &&
    r.params.repetitions === TOURNAMENT_SETUP.repetitions &&
    r.ids.length === original.size &&
    r.ids.every((id) => original.has(id))
  )
}

/** Observaciones en español sobre un resultado cualquiera, sin suponer quién gana. */
export function deriveObservations(r: TournamentResult): Observation[] {
  const obs: Observation[] = []
  const isNice = (id: string) => r.nice[r.ids.indexOf(id)]

  const winner = r.ranking[0]
  obs.push({
    id: 'winner',
    text: isNice(winner.id)
      ? `Gana ${nameOf(winner.id)}, con ${fmt(winner.score)} puntos de media por partida, y es amable: no traiciona nunca antes que su rival.`
      : `Gana ${nameOf(winner.id)}, con ${fmt(winner.score)} puntos de media por partida, y no es amable: en algún duelo traiciona antes que su rival.`,
  })

  if (r.ranking.length >= 8) {
    const top = r.ranking.slice(0, 8)
    const niceCount = top.filter((e) => isNice(e.id)).length
    const firstNotNice = r.ranking.find((e) => !isNice(e.id))
    let text = `${niceCount} de las 8 primeras son amables.`
    if (firstNotNice) {
      text += ` La primera que no lo es, ${nameOf(firstNotNice.id)}, queda en el puesto ${firstNotNice.rank}.`
    }
    obs.push({ id: 'top8-nice', text })
  }

  if (isOriginalSetup(r)) {
    const tftRank = r.ranking.find((e) => e.id === 'tit-for-tat')!.rank
    const published = new Map(FIRST_TOURNAMENT_PUBLISHED.map((e) => [e.id, e.rank]))
    const same = r.ranking.filter((e) => published.get(e.id) === e.rank).length
    obs.push({
      id: 'vs-published',
      text:
        tftRank === 1
          ? `Con los parámetros de 1980, Tit for Tat gana, como en el torneo original. ${same} de las 15 estrategias repiten el puesto publicado.`
          : `Con los parámetros de 1980, Tit for Tat queda en el puesto ${tftRank}; en el torneo original ganó. ${same} de las 15 estrategias repiten el puesto publicado.`,
    })
  }

  return obs
}
