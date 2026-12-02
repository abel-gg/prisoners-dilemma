import type { StrategyDef } from '../engine/types'

export const grudger: StrategyDef = {
  meta: {
    id: 'friedman',
    name: 'Friedman',
    author: 'James W. Friedman',
    fidelity: 'documentada',
    rule: 'Coopera hasta que el rival traiciona por primera vez; a partir de entonces traiciona siempre. Se la conoce también como «Grudger» (rencorosa).',
    tournament: 'first',
  },
  create: () => ({
    decide: ({ opp }) => (opp.includes('D') ? 'D' : 'C'),
  }),
}
