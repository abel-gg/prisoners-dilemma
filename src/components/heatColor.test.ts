import { describe, expect, test } from 'vitest'
import { heatColor } from './heatColor'

describe('heatColor', () => {
  test('neutral between 300 and 450', () => {
    expect(heatColor(375, 200)).toEqual({ hue: 'none', mix: 0, lightText: false })
  })

  test('blue above 450, red below 300', () => {
    expect(heatColor(480, 200).hue).toBe('coop')
    expect(heatColor(250, 200).hue).toBe('defect')
  })

  test('never lands in the blue band where neither dark nor light text is readable', () => {
    for (let score = 450; score <= 1000; score += 1) {
      const { mix, lightText } = heatColor(score, 200)
      if (lightText) expect(mix).toBeGreaterThanOrEqual(82)
      else expect(mix).toBeLessThanOrEqual(68)
    }
  })

  test('reds stay light enough for text in both themes', () => {
    for (let score = 0; score <= 300; score += 1) {
      const { mix, lightText } = heatColor(score, 200)
      expect(mix).toBeLessThanOrEqual(65)
      expect(lightText).toBe(false)
    }
  })
})
