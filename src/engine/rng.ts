/** Deterministic pseudo-random generator: same seed, same sequence. */
export interface Rng {
  /** Number in [0, 1). */
  next(): number
  /** True with probability p. */
  chance(p: number): boolean
  /** Number in [a, b). */
  uniform(a: number, b: number): number
  /** Integer in [a, b], both inclusive. */
  int(a: number, b: number): number
}

/** mulberry32: fast 32-bit PRNG with a good distribution for simulation. */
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

/** Derives a stable seed (32-bit FNV-1a) from several parts. */
export function deriveSeed(...parts: (number | string)[]): number {
  const text = parts.join('|')
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return hash >>> 0
}
