import type { Action, StrategyDef } from '../engine/types'

/** Values of A for which Nydegger defects. */
const DEFECT_ON = new Set([1, 6, 7, 17, 22, 23, 26, 29, 30, 31, 33, 38, 39, 45, 49, 54, 55, 58, 61])

/** Value of a round given (my move, opponent's move). */
function value(own: Action, opp: Action): number {
  if (own === 'C') return opp === 'C' ? 0 : 2
  return opp === 'C' ? 1 : 3
}

/** A = 16·v(last) + 4·v(second to last) + 1·v(third to last). */
export function nydeggerScore(own: readonly Action[], opp: readonly Action[]): number {
  const n = own.length
  return (
    16 * value(own[n - 1], opp[n - 1]) +
    4 * value(own[n - 2], opp[n - 2]) +
    value(own[n - 3], opp[n - 3])
  )
}

export const nydegger: StrategyDef = {
  meta: { id: 'nydegger', fidelity: 'documented', tournament: 'first' },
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
