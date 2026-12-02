import { score } from '../engine/payoffs'
import type { Action, StrategyDef } from '../engine/types'
import { withFinalDefections } from './final'

export interface FreshStartInput {
  currentRound: number
  lastFreshStart: number
  /** My score minus the opponent's. */
  scoreDiff: number
  matchLength: number
  oppLastMove: Action
  /** Opponent defections counted since the last fresh start. */
  rememberedDefections: number
  /** Total opponent moves so far. */
  oppMovesSoFar: number
}

/**
 * Fresh-start conditions: at least 10 points ahead, the opponent just
 * cooperated, at least 10 moves left, at least 20 moves since the previous
 * fresh start, and the opponent's defections at least 3 standard deviations
 * away from a 50/50 split.
 */
export function freshStartAllowed(x: FreshStartInput): boolean {
  const spacingOk = x.lastFreshStart === 0 || x.currentRound - x.lastFreshStart >= 20
  if (!spacingOk) return false
  if (x.scoreDiff < 10) return false
  if (x.matchLength - x.currentRound < 10) return false
  if (x.oppLastMove !== 'C') return false
  const n = x.oppMovesSoFar
  const sd = Math.sqrt(n) / 2
  const lower = n / 2 - 3 * sd
  const upper = n / 2 + 3 * sd
  return x.rememberedDefections <= lower || x.rememberedDefections >= upper
}

export const tidemanChieruzzi: StrategyDef = {
  meta: { id: 'tideman-chieruzzi', fidelity: 'reconstructed', tournament: 'first' },
  create: () => {
    let retaliating = false
    let retaliationLength = 0
    let remaining = 0
    let myScore = 0
    let oppScore = 0
    let lastFreshStart = 0
    let freshStartPending = false
    let remembered = 0

    const decrement = () => {
      if (retaliating) {
        remaining--
        if (remaining === 0) retaliating = false
      }
    }

    return withFinalDefections(2, {
      decide: ({ own, opp, matchLength, payoffs }) => {
        if (opp.length === 0) return 'C'
        const lastOpp = opp[opp.length - 1]
        if (lastOpp === 'D') remembered++
        const [mine, theirs] = score(own[own.length - 1], lastOpp, payoffs)
        myScore += mine
        oppScore += theirs

        if (freshStartPending) {
          freshStartPending = false
          return 'C'
        }

        const currentRound = own.length + 1
        if (
          freshStartAllowed({
            currentRound,
            lastFreshStart,
            scoreDiff: myScore - oppScore,
            matchLength,
            oppLastMove: lastOpp,
            rememberedDefections: remembered,
            oppMovesSoFar: opp.length,
          })
        ) {
          lastFreshStart = currentRound
          retaliating = false
          retaliationLength = 0
          remaining = 0
          remembered = 0
          freshStartPending = true
          return 'C'
        }

        if (retaliating) {
          decrement()
          return 'D'
        }
        if (lastOpp === 'D') {
          retaliating = true
          retaliationLength++
          remaining = retaliationLength
          decrement()
          return 'D'
        }
        return 'C'
      },
    })
  },
}
