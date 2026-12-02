import type { TournamentResult } from './tournament'

const EPSILON = 1e-9

/** Head-to-head record against every other entry, comparing average scores per match. */
export function duelRecord(r: TournamentResult, id: string) {
  const i = r.ids.indexOf(id)
  let wins = 0
  let ties = 0
  let losses = 0
  r.ids.forEach((_, j) => {
    if (j === i) return
    const diff = r.matrix[i][j] - r.matrix[j][i]
    if (diff > EPSILON) wins++
    else if (diff < -EPSILON) losses++
    else ties++
  })
  return { wins, ties, losses }
}
