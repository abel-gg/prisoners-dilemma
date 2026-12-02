import type { StrategyDef } from '../engine/types'

const ROUNDS_TO_COOPERATE = 11
const WINDOW = 10

export const tullock: StrategyDef = {
  meta: {
    id: 'tullock',
    name: 'Tullock',
    author: 'Gordon Tullock',
    fidelity: 'reconstruida',
    rule: 'Coopera en las 11 primeras jugadas. Después coopera al azar con una frecuencia 10 puntos inferior a la del rival en sus 10 últimas jugadas.',
    notes:
      'Interpretación de Axelrod-Python: probabilidad de cooperar = máx(0, proporción de cooperaciones del rival en sus 10 últimas jugadas − 0,10).',
    tournament: 'first',
  },
  create: () => ({
    decide: ({ own, opp, rng }) => {
      if (own.length < ROUNDS_TO_COOPERATE) return 'C'
      const recent = opp.slice(-WINDOW)
      const proportion = recent.filter((m) => m === 'C').length / WINDOW
      return rng.chance(Math.max(0, proportion - 0.1)) ? 'C' : 'D'
    },
  }),
}
