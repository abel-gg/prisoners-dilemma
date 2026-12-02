import { expect, test } from 'vitest'
import { heroDuel } from './heroDuel'

// The hero caption tells a specific story; these checks keep it true for the shipped data.
test('Joss defects first and Tit for Tat answers on the next move', () => {
  const { tft, joss } = heroDuel()
  const jossFirst = joss.indexOf('D')
  expect(jossFirst).toBeGreaterThan(0)
  expect(tft.indexOf('D')).toBe(jossFirst + 1)
})

test('the retaliation bounces back and forth before locking in', () => {
  const { tft, joss } = heroDuel()
  const start = joss.indexOf('D')
  const alternating = tft.slice(start + 1, start + 11).every((m, i) => m !== joss[start + 1 + i])
  expect(alternating).toBe(true)
})

test('both end up defecting to the end', () => {
  const { tft, joss } = heroDuel()
  expect(tft.slice(-50).every((m) => m === 'D')).toBe(true)
  expect(joss.slice(-50).every((m) => m === 'D')).toBe(true)
})
