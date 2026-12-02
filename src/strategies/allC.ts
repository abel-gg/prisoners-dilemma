import type { StrategyDef } from '../engine/types'

export const allC: StrategyDef = {
  meta: { id: 'all-c', fidelity: 'documented', tournament: 'extra' },
  create: () => ({ decide: () => 'C' }),
}
