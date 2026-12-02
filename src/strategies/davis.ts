import type { StrategyDef } from '../engine/types'

const ROUNDS_TO_COOPERATE = 10

export const davis: StrategyDef = {
  meta: {
    id: 'davis',
    name: 'Davis',
    author: 'Morton Davis',
    fidelity: 'documentada',
    rule: 'Coopera en las 10 primeras jugadas. Después traiciona siempre si el rival ha traicionado alguna vez, incluidas esas 10 primeras; si no, coopera.',
    tournament: 'first',
  },
  create: () => ({
    decide: ({ own, opp }) => {
      if (own.length < ROUNDS_TO_COOPERATE) return 'C'
      return opp.includes('D') ? 'D' : 'C'
    },
  }),
}
