import { chiSquarePValue } from '../engine/stats'
import type { StrategyDef } from '../engine/types'

const ALPHA = 0.05

export const graaskamp: StrategyDef = {
  meta: { id: 'graaskamp', fidelity: 'reconstructed', tournament: 'first' },
  create: () => {
    let opponentIsRandom = false
    let nextRandomDefection: number | null = null
    return {
      decide: ({ own, opp, rng }) => {
        const n = own.length
        if (n === 0) return 'C'
        if (n < 56) return opp[n - 1] === 'D' || n === 50 ? 'D' : 'C'

        const cooperations = opp.filter((m) => m === 'C').length
        opponentIsRandom ||= chiSquarePValue(cooperations, opp.length - cooperations) >= ALPHA
        if (opponentIsRandom) return 'D'

        let playsTitForTat = true
        for (let i = 1; i < n; i++) {
          if (opp[i] !== own[i - 1]) {
            playsTitForTat = false
            break
          }
        }
        const isClone = opp.every((m, i) => m === own[i])
        if (playsTitForTat || isClone) return opp[n - 1] === 'D' ? 'D' : 'C'

        if (nextRandomDefection === null) nextRandomDefection = rng.int(5, 15) + n
        if (n === nextRandomDefection) {
          nextRandomDefection = rng.int(5, 15) + n
          return 'D'
        }
        return 'C'
      },
    }
  },
}
