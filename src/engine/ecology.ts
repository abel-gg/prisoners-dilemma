export interface EcologyResult {
  ids: string[]
  /** generations[g][i] = proporción de la estrategia i en la generación g (la 0 es la inicial). */
  generations: number[][]
}

/**
 * Simulación ecológica de Axelrod (1984): en cada generación, la proporción de
 * cada estrategia crece en proporción a su puntuación media contra la población
 * actual (dinámica del replicador en tiempo discreto).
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
