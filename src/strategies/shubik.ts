import type { StrategyDef } from '../engine/types'

export const shubik: StrategyDef = {
  meta: {
    id: 'shubik',
    name: 'Shubik',
    author: 'Martin Shubik',
    fidelity: 'documentada',
    rule: 'Coopera mientras el rival coopere. Si el rival traiciona cuando ella había cooperado, responde con una racha de traiciones que se alarga una jugada cada vez: una la primera vez, dos la segunda, y así sucesivamente. Después vuelve a cooperar.',
    notes:
      'Durante una racha de represalia ignora lo que haga el rival. Interpretación de la descripción de Shubik (1970) según la reconstrucción de Axelrod-Python.',
    tournament: 'first',
  },
  create: () => {
    let retaliating = false
    let retaliationLength = 0
    let remaining = 0
    const decrement = () => {
      if (retaliating) {
        remaining--
        if (remaining === 0) retaliating = false
      }
    }
    return {
      decide: ({ own, opp }) => {
        if (opp.length === 0) return 'C'
        if (retaliating) {
          decrement()
          return 'D'
        }
        if (opp[opp.length - 1] === 'D' && own[own.length - 1] === 'C') {
          retaliating = true
          retaliationLength++
          remaining = retaliationLength
          decrement()
          return 'D'
        }
        return 'C'
      },
    }
  },
}
