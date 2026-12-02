import { chiSquarePValue } from '../engine/stats'
import type { StrategyDef } from '../engine/types'
import { withFinalDefections } from './final'

const ALPHA = 0.05

export const steinRapoport: StrategyDef = {
  meta: { id: 'stein-rapoport', fidelity: 'reconstructed', tournament: 'first' },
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
