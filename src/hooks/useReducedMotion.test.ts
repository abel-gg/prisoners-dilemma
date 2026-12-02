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

test('devuelve true si el sistema pide reducir el movimiento', () => {
  mockMatchMedia(true)
  expect(renderHook(() => useReducedMotion()).result.current).toBe(true)
})

test('devuelve false en caso contrario', () => {
  mockMatchMedia(false)
  expect(renderHook(() => useReducedMotion()).result.current).toBe(false)
})
