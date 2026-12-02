import type { Observation } from '../../engine/observations'
import { formatNumber, strategyName } from './format'

export function renderObservation(o: Observation): string {
  switch (o.kind) {
    case 'winner':
      return o.nice
        ? `Gana ${strategyName(o.id)}, con ${formatNumber(o.score)} puntos de media por partida, y es amable: no traiciona nunca antes que su rival.`
        : `Gana ${strategyName(o.id)}, con ${formatNumber(o.score)} puntos de media por partida, y no es amable: en algún duelo traiciona antes que su rival.`
    case 'top8Nice': {
      const base = `${o.niceCount} de las 8 primeras son amables.`
      return o.firstNotNice
        ? `${base} La primera que no lo es, ${strategyName(o.firstNotNice.id)}, queda en el puesto ${o.firstNotNice.rank}.`
        : base
    }
    case 'vsPublished':
      return o.titForTatRank === 1
        ? `Con los parámetros de 1980, Tit for Tat gana, como en el torneo original. ${o.sameRankCount} de las ${o.total} estrategias repiten el puesto publicado.`
        : `Con los parámetros de 1980, Tit for Tat queda en el puesto ${o.titForTatRank}; en el torneo original ganó. ${o.sameRankCount} de las ${o.total} estrategias repiten el puesto publicado.`
  }
}
