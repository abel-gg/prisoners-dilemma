export interface EcologyResult {
  ids: string[]
  /** generations[g][i] = share of strategy i in generation g (0 is the initial one). */
  generations: number[][]
}

/** First generation after which the share stays below `threshold`, or null if it ends above it. */
export function extinctionGeneration(shares: number[], threshold: number): number | null {
  if (shares.length === 0 || shares[shares.length - 1] >= threshold) return null
  for (let g = shares.length - 1; g >= 0; g--) {
    if (shares[g] >= threshold) return g + 1
  }
  return 0
}

/**
 * Axelrod's (1984) ecological simulation: each generation, a strategy's share
 * grows in proportion to its average score against the current population
 * (discrete-time replicator dynamics).
 */
export function runEcology(
  matrix: number[][],
  ids: string[],
  generations: number,
  initial?: number[],
): EcologyResult {
  const n = ids.length
  let p = initial ? [...initial] : new Array<number>(n).fill(1 / n)
  const history = [p]
  for (let g = 0; g < generations; g++) {
    const fitness = p.map((_, i) => matrix[i].reduce((acc, m, j) => acc + p[j] * m, 0))
    const mean = p.reduce((acc, pi, i) => acc + pi * fitness[i], 0)
    p = mean > 0 ? p.map((pi, i) => (pi * fitness[i]) / mean) : [...p]
    history.push(p)
  }
  return { ids, generations: history }
}
