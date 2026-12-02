import type { Action, StrategyDef } from '../engine/types'

/** Valores de A para los que Nydegger traiciona. */
const DEFECT_ON = new Set([1, 6, 7, 17, 22, 23, 26, 29, 30, 31, 33, 38, 39, 45, 49, 54, 55, 58, 61])

/** Valor de cada jugada según (mi jugada, la del rival). */
function value(own: Action, opp: Action): number {
  if (own === 'C') return opp === 'C' ? 0 : 2
  return opp === 'C' ? 1 : 3
}

/** A = 16·v(última) + 4·v(penúltima) + 1·v(antepenúltima). */
export function nydeggerScore(own: readonly Action[], opp: readonly Action[]): number {
  const n = own.length
  return (
    16 * value(own[n - 1], opp[n - 1]) +
    4 * value(own[n - 2], opp[n - 2]) +
    value(own[n - 3], opp[n - 3])
  )
}

export const nydegger: StrategyDef = {
  meta: {
    id: 'nydegger',
    name: 'Nydegger',
    author: 'Rudy Nydegger',
    fidelity: 'documentada',
    rule: 'En las dos primeras jugadas actúa como Tit for Tat; en la tercera traiciona si el rival abrió con traición y luego cooperación. Desde la cuarta codifica las tres últimas jugadas en un número A entre 0 y 63 y traiciona solo si A está en una lista fija de 19 valores.',
    notes:
      'Cada jugada vale 0 (ambos cooperan), 1 (traiciona solo ella), 2 (traiciona solo el rival) o 3 (ambos traicionan). A = 16·última + 4·penúltima + antepenúltima. Lista: 1, 6, 7, 17, 22, 23, 26, 29, 30, 31, 33, 38, 39, 45, 49, 54, 55, 58, 61.',
    tournament: 'first',
  },
  create: () => ({
    decide: ({ own, opp }) => {
      const n = own.length
      if (n === 0) return 'C'
      const tft: Action = opp[n - 1]
      if (n === 1) return tft
      if (n === 2) return opp[0] === 'D' && opp[1] === 'C' ? 'D' : tft
      return DEFECT_ON.has(nydeggerScore(own, opp)) ? 'D' : 'C'
    },
  }),
}
