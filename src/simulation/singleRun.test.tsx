import { expect, test, vi } from 'vitest'
import { render } from '@testing-library/react'
import { LocaleProvider } from '../i18n/LocaleProvider'
import { SimulationProvider } from './SimulationProvider'
import { SourcesSection } from '../sections/08Sources'
import { runTournament } from '../engine/tournament'

vi.mock('../engine/tournament', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../engine/tournament')>()
  return { ...actual, runTournament: vi.fn(actual.runTournament) }
})

test('the 1980 tournament runs once for both the simulation and the method notes', () => {
  render(
    <LocaleProvider locale="es">
      <SimulationProvider>
        <SourcesSection />
      </SimulationProvider>
    </LocaleProvider>,
  )
  expect(runTournament).toHaveBeenCalledTimes(1)
})
