import type { StrategyDef } from '../engine/types'

export const allD: StrategyDef = {
  meta: { id: 'all-d', fidelity: 'documented', tournament: 'extra' },
  create: () => ({ decide: () => 'D' }),
}
