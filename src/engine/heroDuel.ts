import { getStrategy } from '../strategies/registry'
import { playMatch } from './match'
import { deriveSeed } from './rng'
import type { Action } from './types'

/**
 * Seed for the illustrative Tit for Tat vs Joss match on the first screen. It is
 * a chosen example, not a tournament result: seed 22 is the first one whose match
 * shows the full story the caption tells (a surprise, an echo, a lock-in). The
 * tests in heroDuel.test.ts keep that caption true.
 */
const HERO_SEED = 22
const ROUNDS = 200

export function heroDuel(): { tft: Action[]; joss: Action[] } {
  const m = playMatch(getStrategy('tit-for-tat'), getStrategy('joss'), {
    rounds: ROUNDS,
    seedA: deriveSeed('hero', HERO_SEED, 'tit-for-tat'),
    seedB: deriveSeed('hero', HERO_SEED, 'joss'),
  })
  return { tft: m.movesA, joss: m.movesB }
}
