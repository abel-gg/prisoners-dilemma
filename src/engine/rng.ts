/** Generador pseudoaleatorio determinista: misma semilla, misma secuencia. */
export interface Rng {
  /** Número en [0, 1). */
  next(): number
  /** Cierto con probabilidad p. */
  chance(p: number): boolean
  /** Número en [a, b). */
  uniform(a: number, b: number): number
  /** Entero en [a, b], ambos incluidos. */
  int(a: number, b: number): number
}

/** mulberry32: PRNG de 32 bits, rápido y con buena distribución para simulación. */
export function createRng(seed: number): Rng {
  let state = seed >>> 0
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return {
    next,
    chance: (p) => next() < p,
    uniform: (a, b) => a + (b - a) * next(),
    int: (a, b) => a + Math.floor(next() * (b - a + 1)),
  }
}

/** Deriva una semilla estable (FNV-1a de 32 bits) a partir de varias partes. */
export function deriveSeed(...parts: (number | string)[]): number {
  const text = parts.join('|')
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return hash >>> 0
}
