import type { StrategyDef } from '../engine/types'

const START = 1
const END = 0.5
const ROUNDS_OF_DECAY = 200

/** Probabilidad de cooperar tras una cooperación del rival, con t jugadas ya hechas. */
export function feldCoopProbability(t: number): number {
  const slope = (END - START) / ROUNDS_OF_DECAY
  return Math.max(START + slope * t, END)
}

export const feld: StrategyDef = {
  meta: {
    id: 'feld',
    name: 'Feld',
    author: 'Scott Feld',
    fidelity: 'reconstruida',
    rule: 'Responde siempre a una traición con otra traición. Tras una cooperación del rival coopera con una probabilidad que empieza en 1 y baja de forma gradual hasta 0,5 en la jugada 200.',
    notes:
      'La descripción original no dice cómo disminuye la probabilidad; el descenso lineal es un supuesto de la reconstrucción de Axelrod-Python.',
    tournament: 'first',
  },
  create: () => ({
    decide: ({ own, opp, rng }) => {
      if (opp.length === 0) return 'C'
      if (opp[opp.length - 1] === 'D') return 'D'
      return rng.chance(feldCoopProbability(own.length)) ? 'C' : 'D'
    },
  }),
}
