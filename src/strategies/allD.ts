import type { StrategyDef } from '../engine/types'

export const allD: StrategyDef = {
  meta: {
    id: 'all-d',
    name: 'Siempre traiciona (ALL-D)',
    author: 'Referencia',
    fidelity: 'documentada',
    rule: 'Traiciona en todas las jugadas, haga lo que haga el rival.',
    tournament: 'extra',
  },
  create: () => ({ decide: () => 'D' }),
}
