import { describe, expect, test } from 'vitest'
import { strategies } from './strategies'
import { renderObservation } from './observations'
import { sections } from './page'
import { EXTRAS, FIRST_TOURNAMENT } from '../../strategies/registry'
import { SECTION_IDS } from '../../sections/sections'

describe('strategy copy', () => {
  const all = [...FIRST_TOURNAMENT, ...EXTRAS]

  test('every registered strategy has a name, author and rule', () => {
    for (const s of all) {
      const copy = strategies[s.meta.id]
      expect(copy, s.meta.id).toBeDefined()
      expect(copy.name.trim()).toBeTruthy()
      expect(copy.author.trim()).toBeTruthy()
      expect(copy.rule.trim()).toBeTruthy()
    }
  })

  test('every reconstructed strategy explains its assumptions', () => {
    for (const s of all.filter((s) => s.meta.fidelity === 'reconstructed')) {
      expect(strategies[s.meta.id].notes?.trim(), s.meta.id).toBeTruthy()
    }
  })
})

describe('section copy', () => {
  test('every section has a title and a unique anchor', () => {
    const anchors = SECTION_IDS.map((id) => sections[id].anchor)
    expect(new Set(anchors).size).toBe(anchors.length)
    expect(SECTION_IDS.every((id) => sections[id].title.trim().length > 0)).toBe(true)
  })
})

describe('renderObservation', () => {
  test('winner that is not nice', () => {
    expect(renderObservation({ kind: 'winner', id: 'all-d', score: 468, nice: false })).toBe(
      'Gana Siempre traiciona (ALL-D), con 468 puntos de media por partida, y no es amable: en algún duelo traiciona antes que su rival.',
    )
  })

  test('uses a decimal comma', () => {
    expect(
      renderObservation({ kind: 'winner', id: 'tit-for-tat', score: 509.66, nice: true }),
    ).toContain('509,7')
  })

  test('comparison with the published ranking when Tit for Tat does not win', () => {
    expect(
      renderObservation({ kind: 'vsPublished', titForTatRank: 3, sameRankCount: 5, total: 15 }),
    ).toBe(
      'Con los parámetros de 1980, Tit for Tat queda en el puesto 3; en el torneo original ganó. 5 de las 15 estrategias repiten el puesto publicado.',
    )
  })
})
