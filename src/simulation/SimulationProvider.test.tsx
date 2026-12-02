import { expect, test } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { SimulationProvider, useSimulation } from './SimulationProvider'
import { DEFAULT_PARAMS } from '../engine/tournament'

const wrapper = ({ children }: { children: ReactNode }) => (
  <SimulationProvider>{children}</SimulationProvider>
)

test('starts with the 1980 tournament already run', () => {
  const { result } = renderHook(() => useSimulation(), { wrapper })
  expect(result.current.result.params).toEqual(DEFAULT_PARAMS)
  expect(result.current.result.ranking).toHaveLength(15)
})

test('runs again with new parameters, normalised', () => {
  const { result } = renderHook(() => useSimulation(), { wrapper })
  act(() => result.current.run({ rounds: 50, strategyIds: ['tit-for-tat', 'all-d', 'nope'] }))
  expect(result.current.result.params.rounds).toBe(50)
  expect(result.current.result.ids).toEqual(['tit-for-tat', 'all-d'])
})

test('reset goes back to the 1980 setup', () => {
  const { result } = renderHook(() => useSimulation(), { wrapper })
  act(() => result.current.run({ rounds: 50 }))
  act(() => result.current.reset())
  expect(result.current.result.params).toEqual(DEFAULT_PARAMS)
})
