import type { Action } from './types'

/** R: recompensa (CC) · T: tentación (DC) · P: castigo (DD) · S: pago del primo (CD). */
export interface Payoffs {
  R: number
  T: number
  P: number
  S: number
}

/** Valores usados por Axelrod en sus dos torneos. */
export const AXELROD_PAYOFFS: Payoffs = { R: 3, T: 5, P: 1, S: 0 }

/** Puntos de cada jugador para una jugada (a, b). */
export function score(a: Action, b: Action, p: Payoffs = AXELROD_PAYOFFS): [number, number] {
  if (a === 'C' && b === 'C') return [p.R, p.R]
  if (a === 'C' && b === 'D') return [p.S, p.T]
  if (a === 'D' && b === 'C') return [p.T, p.S]
  return [p.P, p.P]
}
