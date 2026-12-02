import { score } from '../engine/payoffs'
import type { Action, StrategyDef } from '../engine/types'
import { withFinalDefections } from './final'

export interface FreshStartInput {
  currentRound: number
  lastFreshStart: number
  /** Mis puntos menos los del rival. */
  scoreDiff: number
  matchLength: number
  oppLastMove: Action
  /** Traiciones del rival contadas desde el último nuevo comienzo. */
  rememberedDefections: number
  /** Jugadas totales del rival hasta ahora. */
  oppMovesSoFar: number
}

/**
 * Condiciones del «nuevo comienzo»: ir 10 puntos por delante, que el rival
 * acabe de cooperar, que queden al menos 10 jugadas, que hayan pasado 20 desde
 * el anterior y que las traiciones del rival se alejen 3 desviaciones típicas
 * de un reparto 50/50.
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
  meta: {
    id: 'tideman-chieruzzi',
    name: 'Tideman y Chieruzzi',
    author: 'T. Nicolaus Tideman y Paula Chieruzzi',
    fidelity: 'reconstruida',
    rule: 'Juega como Tit for Tat, pero responde a cada nueva traición con una racha de represalia una jugada más larga que la anterior. Si va ganando claramente y el rival parece dispuesto a cooperar, le ofrece un «nuevo comienzo»: coopera dos veces y olvida el historial de represalias. Traiciona en las dos últimas jugadas.',
    notes:
      'Reconstrucción interpretada por Axelrod-Python. Nuevo comienzo: ir al menos 10 puntos por delante, que el rival acabe de cooperar, que falten al menos 10 jugadas, que hayan pasado 20 desde el anterior y que el número de traiciones del rival se aleje 3 desviaciones típicas de un reparto 50/50. Como en la biblioteca, el recuento de traiciones se reinicia en cada nuevo comienzo, pero el número de jugadas usado en la prueba es el total.',
    tournament: 'first',
  },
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
