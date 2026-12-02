import { describe, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { act } from 'react'
import type { ReactNode } from 'react'
import { LocaleProvider } from './i18n/LocaleProvider'
import { SimulationProvider, useSimulation } from './simulation/SimulationProvider'
import { es } from './content/es'
import { AnalysisSection } from './sections/05Analysis'
import { SimulationSection } from './sections/04Simulation'
import { DuelTape } from './components/DuelTape'
import { heatColor } from './components/heatColor'
import { FIRST_TOURNAMENT } from './strategies/registry'

let api: ReturnType<typeof useSimulation> | null = null
function Grab() {
  api = useSimulation()
  return null
}

function wrap(node: ReactNode) {
  return render(
    <LocaleProvider locale="es">
      <SimulationProvider>
        <Grab />
        {node}
      </SimulationProvider>
    </LocaleProvider>,
  )
}

describe('final review fixes', () => {
  test('removing the extras never leaves fewer than two strategies', async () => {
    const user = userEvent.setup()
    wrap(<AnalysisSection />)
    act(() => api!.run({ strategyIds: ['tit-for-two-tats', 'revised-downing'] }))
    const remove = screen.getByRole('button', { name: es.analysis.live.removeExtras })
    expect(remove).toBeDisabled()
    await user.click(remove)
    expect(api!.result.ids).toEqual(['tit-for-two-tats', 'revised-downing'])
  })

  test('run() ignores a selection of fewer than two strategies instead of crashing', () => {
    wrap(null)
    act(() => api!.run({ strategyIds: ['tit-for-tat'] }))
    expect(api!.result.ids).toHaveLength(15)
  })

  test('heat colours depend on points per move, not on match length', () => {
    expect(heatColor(30, 10).hue).toBe('coop')
    expect(heatColor(3000, 1000).hue).toBe('coop')
    expect(heatColor(10, 10).hue).toBe('defect')
    expect(heatColor(1000, 1000).hue).toBe('defect')
    expect(heatColor(375, 200).hue).toBe('none')
  })

  test('a self-play duel renders without duplicate React keys', () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(
      <LocaleProvider locale="es">
        <DuelTape
          ariaLabel="x"
          rows={[
            { label: 'Tit for Tat', moves: ['C', 'C'] },
            { label: 'Tit for Tat', moves: ['C', 'C'] },
          ]}
        />
      </LocaleProvider>,
    )
    expect(errors).not.toHaveBeenCalled()
    errors.mockRestore()
  })

  test('strategies whose notes admit departures from the original are marked reconstructed', () => {
    const reconstructed = FIRST_TOURNAMENT.filter((s) => s.meta.fidelity === 'reconstructed').map(
      (s) => s.meta.id,
    )
    expect(reconstructed).toContain('stein-rapoport')
    expect(reconstructed).toContain('shubik')
  })

  test('the analysis cites its sources next to the claims', () => {
    wrap(<AnalysisSection />)
    expect(screen.getByText('Axelrod (1984)')).toBeInTheDocument()
    expect(screen.getByText('Dawkins (1989)')).toBeInTheDocument()
  })

  test('the selected duel follows a rerun with new settings', async () => {
    const user = userEvent.setup()
    const { container } = wrap(<SimulationSection />)
    await user.click(
      screen.getByTitle((t) => t.startsWith(`${es.simulation.duel.title('Joss', 'Tit for Tat')}:`)),
    )
    act(() => api!.run({ rounds: 50 }))
    expect(
      screen.getByRole('heading', { name: es.simulation.duel.title('Joss', 'Tit for Tat') }),
    ).toBeInTheDocument()
    const strips = container.querySelectorAll('.duel-view .tape-strip')
    expect(strips[0].children).toHaveLength(50)
  })

  test('the ranking shows the published score next to the simulated one', () => {
    wrap(<SimulationSection />)
    const table = screen.getByRole('table', { name: es.simulation.ranking.title })
    const tft = within(table).getByText('Tit for Tat').closest('tr')!
    expect(within(tft).getByText('504')).toBeInTheDocument()
  })
})
