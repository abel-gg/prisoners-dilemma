import type { StrategyDef } from '../engine/types'

export const anonymous: StrategyDef = {
  meta: {
    id: 'anonymous',
    name: 'Anónimo',
    author: 'Estudiante de posgrado (nombre no publicado)',
    fidelity: 'reconstruida',
    rule: 'En cada jugada coopera con una probabilidad elegida al azar entre el 30 % y el 70 %.',
    notes:
      'La descripción original está incompleta. Como Axelrod-Python, se usa solo su última parte: la probabilidad de cooperar se sortea en cada jugada entre 0,3 y 0,7.',
    tournament: 'first',
  },
  create: () => ({
    decide: ({ rng }) => {
      const r = rng.uniform(0.3, 0.7)
      return rng.chance(r) ? 'C' : 'D'
    },
  }),
}
