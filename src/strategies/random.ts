import type { StrategyDef } from '../engine/types'

export const random: StrategyDef = {
  meta: {
    id: 'random',
    name: 'Random',
    author: 'Incluida por Axelrod',
    fidelity: 'documentada',
    rule: 'Coopera o traiciona al azar, con probabilidad 1/2 cada opción. Axelrod la añadió al torneo como referencia.',
    tournament: 'first',
  },
  create: () => ({
    decide: ({ rng }) => (rng.chance(0.5) ? 'C' : 'D'),
  }),
}
