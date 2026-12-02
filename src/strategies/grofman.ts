import type { StrategyDef } from '../engine/types'

export const grofman: StrategyDef = {
  meta: {
    id: 'grofman',
    name: 'Grofman',
    author: 'Bernard Grofman',
    fidelity: 'documentada',
    rule: 'Coopera si en la jugada anterior ambos hicieron lo mismo. Si hicieron cosas distintas, coopera con probabilidad 2/7.',
    tournament: 'first',
  },
  create: () => ({
    decide: ({ own, opp, rng }) => {
      if (own.length === 0 || own[own.length - 1] === opp[opp.length - 1]) return 'C'
      return rng.chance(2 / 7) ? 'C' : 'D'
    },
  }),
}
