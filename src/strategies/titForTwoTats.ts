import type { StrategyDef } from '../engine/types'

export const titForTwoTats: StrategyDef = {
  meta: {
    id: 'tit-for-two-tats',
    name: 'Tit for Two Tats',
    author: 'John Maynard Smith (segundo torneo)',
    fidelity: 'documentada',
    rule: 'Coopera salvo que el rival haya traicionado en las dos jugadas anteriores. Más indulgente que Tit for Tat.',
    notes:
      'No participó en el primer torneo. Axelrod señaló que habría ganado de haberse presentado. John Maynard Smith la envió al segundo torneo, donde quedó en el puesto 24.',
    tournament: 'extra',
  },
  create: () => ({
    decide: ({ opp }) => {
      const n = opp.length
      return n >= 2 && opp[n - 1] === 'D' && opp[n - 2] === 'D' ? 'D' : 'C'
    },
  }),
}
