import { chiSquarePValue } from '../engine/stats'
import type { StrategyDef } from '../engine/types'

const ALPHA = 0.05

export const graaskamp: StrategyDef = {
  meta: {
    id: 'graaskamp',
    name: 'Graaskamp',
    author: 'James Graaskamp',
    fidelity: 'reconstruida',
    rule: 'Juega Tit for Tat durante 50 jugadas, traiciona en la 51 para tantear al rival y vuelve a Tit for Tat hasta la 56. Después: si el rival parece aleatorio, traiciona siempre; si juega como Tit for Tat o como ella misma, sigue con Tit for Tat; en otro caso coopera, con traiciones esporádicas cada 5 a 15 jugadas.',
    notes:
      'La parte original que identificaba al rival «por analogía» no se conoce. Como Axelrod-Python, se usa una prueba chi-cuadrado (α = 0,05) para detectar rivales aleatorios, y la comprobación de clon es un supuesto. Se reproduce también un efecto de la biblioteca: la traición esporádica solo se comprueba en la última rama, así que puede no volver a producirse.',
    tournament: 'first',
  },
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
