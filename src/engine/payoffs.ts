import type { Action } from './types'

/** R: reward (CC) · T: temptation (DC) · P: punishment (DD) · S: sucker's payoff (CD). */
export interface Payoffs {
  R: number
  T: number
  P: number
  S: number
}

/** Values used by Axelrod in both tournaments. */
export const AXELROD_PAYOFFS: Payoffs = { R: 3, T: 5, P: 1, S: 0 }

/** Points for each player for one round (a, b). */
export function score(a: Action, b: Action, p: Payoffs = AXELROD_PAYOFFS): [number, number] {
  if (a === 'C' && b === 'C') return [p.R, p.R]
  if (a === 'C' && b === 'D') return [p.S, p.T]
  if (a === 'D' && b === 'C') return [p.T, p.S]
  return [p.P, p.P]
}
