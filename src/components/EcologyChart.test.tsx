import { describe, expect, test } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EcologyChart, generationFromPointer, logStops } from './EcologyChart'
import { LocaleProvider } from '../i18n/LocaleProvider'
import { SimulationProvider } from '../simulation/SimulationProvider'
import { es } from '../content/es'

const ui = es.evolution.chart

describe('generationFromPointer', () => {
  test('inverts the log scale', () => {
    expect(generationFromPointer(0, 500, 1000)).toBe(0)
    expect(generationFromPointer(500, 500, 1000)).toBe(1000)
    // Half the width on a log10(g + 1) axis is around generation 31.
    expect(generationFromPointer(250, 500, 1000)).toBe(31)
  })

  test('clamps outside the plot', () => {
    expect(generationFromPointer(-20, 500, 1000)).toBe(0)
    expect(generationFromPointer(900, 500, 1000)).toBe(1000)
  })
})

describe('logStops', () => {
  test('starts at 0, ends at the last generation and never repeats', () => {
    const stops = logStops(1000)
    expect(stops[0]).toBe(0)
    expect(stops.at(-1)).toBe(1000)
    expect(new Set(stops).size).toBe(stops.length)
    expect(stops).toEqual([...stops].sort((a, b) => a - b))
  })
})

function setup() {
  const user = userEvent.setup()
  const view = render(
    <LocaleProvider locale="es">
      <SimulationProvider>
        <EcologyChart />
      </SimulationProvider>
    </LocaleProvider>,
  )
  return { user, ...view }
}

describe('EcologyChart', () => {
  test('arrow keys walk through the generations and describe the population', async () => {
    const { user } = setup()
    await user.tab()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('status')).toHaveTextContent(ui.generation(0))
    await user.keyboard('{End}')
    const tip = screen.getByRole('status')
    expect(tip).toHaveTextContent(ui.generation(1000))
    expect(tip).toHaveTextContent(`${es.name('stein-rapoport')}: ${es.fixed(32.3)} %`)
    expect(tip).toHaveTextContent(ui.extinctCount(7))
  })

  test('draws each line with a few hundred points rather than one per generation', () => {
    const { container } = setup()
    for (const path of container.querySelectorAll('path.eco-line')) {
      const points = path.getAttribute('d')!.split(/[ML]/).filter(Boolean)
      expect(points.length).toBeLessThanOrEqual(250)
      expect(points.at(-1)).toMatch(/^1000\.0,/)
    }
  })

  test('hovering a row of the table highlights its line', () => {
    const { container } = setup()
    fireEvent.mouseEnter(screen.getByRole('row', { name: /Tit for Tat/ }))
    expect(container.querySelectorAll('path.eco-line.is-focus')).toHaveLength(1)
    expect(container.querySelector('svg')).toHaveClass('has-focus')
  })
})
