import type { Strategy } from '../engine/types'

/**
 * Traiciona en las n últimas jugadas de la partida, como hacían algunas
 * estrategias del torneo de 1980 que conocían su longitud. La estrategia
 * interna se consulta siempre, para que su estado avance con normalidad.
 */
export function withFinalDefections(n: number, inner: Strategy): Strategy {
  return {
    decide(view) {
      const move = inner.decide(view)
      const remaining = view.matchLength - view.own.length
      return remaining >= 1 && remaining <= n ? 'D' : move
    },
  }
}
