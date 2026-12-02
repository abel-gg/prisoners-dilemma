import type { StrategyDef } from '../engine/types'

const P_COOPERATE = 0.9

export const joss: StrategyDef = {
  meta: {
    id: 'joss',
    name: 'Joss',
    author: 'Johann Joss',
    fidelity: 'documentada',
    rule: 'Como Tit for Tat, pero tras una cooperación del rival traiciona por sorpresa el 10 % de las veces. Siempre responde a una traición con otra.',
    tournament: 'first',
  },
  create: () => ({
    decide: ({ opp, rng }) => {
      if (opp.length === 0) return 'C'
      if (opp[opp.length - 1] === 'D') return 'D'
      return rng.chance(P_COOPERATE) ? 'C' : 'D'
    },
  }),
}
