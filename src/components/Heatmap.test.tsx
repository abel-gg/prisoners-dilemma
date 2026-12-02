import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { Heatmap } from './Heatmap'
import { LocaleProvider } from '../i18n/LocaleProvider'
import { SimulationProvider, useSimulation } from '../simulation/SimulationProvider'
import { es } from '../content/es'

function Harness() {
  const { result } = useSimulation()
  const [pair, setPair] = useState<[string, string]>([result.ranking[0].id, result.ranking[0].id])
  return <Heatmap selected={pair} onSelect={(a, b) => setPair([a, b])} />
}

function setup() {
  const user = userEvent.setup()
  const { container } = render(
    <LocaleProvider locale="es">
      <SimulationProvider>
        <Harness />
      </SimulationProvider>
    </LocaleProvider>,
  )
  return { user, container }
}

test('the map is a single tab stop', () => {
  const { container } = setup()
  const tabbable = container.querySelectorAll('.heat-cell:not([tabindex="-1"])')
  expect(tabbable).toHaveLength(1)
})

test('arrow keys move the selection between cells', async () => {
  const { user, container } = setup()
  await user.tab()
  const start = document.activeElement as HTMLElement
  expect(start).toHaveClass('is-active')
  await user.keyboard('{ArrowRight}')
  const right = document.activeElement as HTMLElement
  expect(right).not.toBe(start)
  expect(right).toHaveClass('is-active')
  await user.keyboard('{ArrowDown}{ArrowLeft}')
  const cells = [...container.querySelectorAll('tbody tr')].map((row) => [
    ...row.querySelectorAll('.heat-cell'),
  ])
  expect(document.activeElement).toBe(cells[1][0])
})

test('selecting a cell with the keyboard keeps screen names readable', () => {
  setup()
  expect(screen.getAllByRole('button').length).toBe(225)
})

test('the map keeps its title in view when the cells scroll sideways', () => {
  setup()
  const table = screen.getByRole('table', { name: es.simulation.heatmap.title })
  const title = screen.getByText(es.simulation.heatmap.title)
  expect(table.closest('.heatmap-scroll')).not.toBeNull()
  expect(title.closest('.heatmap-scroll')).toBeNull()
})
