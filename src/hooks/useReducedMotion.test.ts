import { afterEach, expect, test, vi } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useReducedMotion } from './useReducedMotion'

function mockMatchMedia(matches: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes('prefers-reduced-motion: reduce') ? matches : false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
}

afterEach(() => vi.restoreAllMocks())

test('returns true when the system asks for reduced motion', () => {
  mockMatchMedia(true)
  expect(renderHook(() => useReducedMotion()).result.current).toBe(true)
})

test('returns false otherwise', () => {
  mockMatchMedia(false)
  expect(renderHook(() => useReducedMotion()).result.current).toBe(false)
})
