import type { StrategyDef } from '../engine/types'

export const titForTat: StrategyDef = {
  meta: {
    id: 'tit-for-tat',
    name: 'Tit for Tat',
    author: 'Anatol Rapoport',
    fidelity: 'documentada',
    rule: 'Coopera en la primera jugada y después repite la jugada anterior del rival.',
    tournament: 'first',
  },
  create: () => ({
    decide: ({ opp }) => (opp.length === 0 ? 'C' : opp[opp.length - 1]),
  }),
}
