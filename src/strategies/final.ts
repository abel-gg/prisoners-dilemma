import type { Strategy } from '../engine/types'

/**
 * Defects on the last n moves of the match, as some 1980 entries did because
 * they knew its length. The inner strategy is still consulted every turn so
 * its state keeps advancing normally.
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
