import type { StrategyDef } from '../engine/types'

export const allC: StrategyDef = {
  meta: {
    id: 'all-c',
    name: 'Siempre coopera (ALL-C)',
    author: 'Referencia',
    fidelity: 'documentada',
    rule: 'Coopera en todas las jugadas, haga lo que haga el rival.',
    tournament: 'extra',
  },
  create: () => ({ decide: () => 'C' }),
}
