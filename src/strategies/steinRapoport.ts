import { chiSquarePValue } from '../engine/stats'
import type { StrategyDef } from '../engine/types'
import { withFinalDefections } from './final'

const ALPHA = 0.05

export const steinRapoport: StrategyDef = {
  meta: {
    id: 'stein-rapoport',
    name: 'Stein y Rapoport',
    author: 'William Stein y Amnon Rapoport',
    fidelity: 'documentada',
    rule: 'Coopera en las cuatro primeras jugadas y después juega Tit for Tat. Cada 15 jugadas aplica una prueba chi-cuadrado a las jugadas del rival: si no puede descartar que juegue al azar, traiciona hasta la siguiente comprobación. Traiciona en las dos últimas jugadas.',
    notes:
      'La descripción original menciona además una comprobación de alternancia (CD/DC) que la reconstrucción de Axelrod-Python no implementa; aquí tampoco.',
    tournament: 'first',
  },
  create: () => {
    let opponentIsRandom = false
    return withFinalDefections(2, {
      decide: ({ own, opp }) => {
        const round = own.length + 1
        if (round < 5) return 'C'
        const tft = opp[opp.length - 1]
        if (round < 15) return tft
        if (round % 15 === 0) {
          const cooperations = opp.filter((m) => m === 'C').length
          opponentIsRandom = chiSquarePValue(cooperations, opp.length - cooperations) >= ALPHA
        }
        return opponentIsRandom ? 'D' : tft
      },
    })
  },
}
