import { describe, expect, test } from 'vitest'
import { es } from './es'
import { en } from './en'
import { EXTRAS, FIRST_TOURNAMENT } from '../strategies/registry'

type Kind = 'string' | 'number' | 'function' | 'array' | 'object' | 'other'
function kindOf(v: unknown): Kind {
  if (Array.isArray(v)) return 'array'
  if (typeof v === 'string') return 'string'
  if (typeof v === 'number') return 'number'
  if (typeof v === 'function') return 'function'
  if (typeof v === 'object' && v !== null) return 'object'
  return 'other'
}

/** Lists every path whose presence or kind differs between two dictionaries. */
function diff(a: unknown, b: unknown, path = ''): string[] {
  const ka = kindOf(a)
  const kb = kindOf(b)
  if (ka !== kb) return [`${path || '(root)'}: ${ka} vs ${kb}`]
  if (ka !== 'object') return []
  const oa = a as Record<string, unknown>
  const ob = b as Record<string, unknown>
  const keys = new Set([...Object.keys(oa), ...Object.keys(ob)])
  return [...keys].flatMap((k) => diff(oa[k], ob[k], path ? `${path}.${k}` : k))
}

describe('locales', () => {
  test('Spanish and English have the same keys and value kinds', () => {
    expect(diff(es, en)).toEqual([])
  })

  test('every registered strategy has a name, author and rule in both languages', () => {
    for (const copy of [es, en]) {
      for (const s of [...FIRST_TOURNAMENT, ...EXTRAS]) {
        const c = copy.strategies[s.meta.id]
        expect(c, `${s.meta.id}`).toBeDefined()
        expect(c.name.trim() && c.author.trim() && c.rule.trim()).toBeTruthy()
        if (s.meta.fidelity === 'reconstructed') expect(c.notes?.trim(), s.meta.id).toBeTruthy()
      }
    }
  })
})

describe('first screen copy', () => {
  // The first screen is laid out to fit one viewport; both languages must take the same room.
  test('the deck has a similar length in both languages', () => {
    const ratio = en.page.dek.length / es.page.dek.length
    expect(ratio).toBeGreaterThan(0.9)
    expect(ratio).toBeLessThan(1.1)
  })

  test('the hero caption has a similar length in both languages', () => {
    const ratio = en.heroDuel.caption.length / es.heroDuel.caption.length
    expect(ratio).toBeGreaterThan(0.9)
    expect(ratio).toBeLessThan(1.1)
  })
})

describe('observations', () => {
  test('Spanish winner sentence uses a decimal comma', () => {
    expect(es.observation({ kind: 'winner', id: 'tit-for-tat', score: 509.66, nice: true })).toBe(
      'Gana Tit for Tat con 509,7 puntos por duelo, y nunca traicionó la primera.',
    )
  })

  test('English winner sentence uses a decimal point', () => {
    expect(en.observation({ kind: 'winner', id: 'all-d', score: 468, nice: false })).toBe(
      'Always Defect (ALL-D) wins with 468 points per match, and it does defect first.',
    )
  })

  test('comparison with the published ranking when Tit for Tat does not win', () => {
    expect(
      es.observation({ kind: 'vsPublished', titForTatRank: 3, sameRankCount: 5, total: 15 }),
    ).toBe(
      'Con los parámetros de 1980, Tit for Tat queda tercera; en el torneo original ganó. Solo 5 de las 15 estrategias repiten puesto.',
    )
  })
})
