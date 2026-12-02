import type { StrategyDef } from '../engine/types'

const START = 1
const END = 0.5
const ROUNDS_OF_DECAY = 200

/** Probability of cooperating after an opponent cooperation, with t moves already played. */
export function feldCoopProbability(t: number): number {
  const slope = (END - START) / ROUNDS_OF_DECAY
  return Math.max(START + slope * t, END)
}

export const feld: StrategyDef = {
  meta: { id: 'feld', fidelity: 'reconstructed', tournament: 'first' },
  create: () => ({
    decide: ({ own, opp, rng }) => {
      if (opp.length === 0) return 'C'
      if (opp[opp.length - 1] === 'D') return 'D'
      return rng.chance(feldCoopProbability(own.length)) ? 'C' : 'D'
    },
  }),
}
