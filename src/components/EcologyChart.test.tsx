import { describe, expect, test } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EcologyChart, generationFromPointer, logStops } from './EcologyChart'
import { LocaleProvider } from '../i18n/LocaleProvider'
import { SimulationProvider } from '../simulation/SimulationProvider'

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
    expect(screen.getByRole('status')).toHaveTextContent('Generación 0')
    await user.keyboard('{End}')
    const tip = screen.getByRole('status')
    expect(tip).toHaveTextContent('Generación 1000')
    expect(tip).toHaveTextContent('Stein y Rapoport: 32,3 %')
    expect(tip).toHaveTextContent('7 ya han desaparecido')
  })

  test('hovering a row of the table highlights its line', () => {
    const { container } = setup()
    fireEvent.mouseEnter(screen.getByRole('row', { name: /Tit for Tat/ }))
    expect(container.querySelectorAll('path.eco-line.is-focus')).toHaveLength(1)
    expect(container.querySelector('svg')).toHaveClass('has-focus')
  })
})
