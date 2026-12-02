import { describe, expect, test } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DuelTape, indexFromPointer } from './DuelTape'
import { LocaleProvider } from '../i18n/LocaleProvider'
import type { Action } from '../engine/types'
import { es } from '../content/es'

const { move, cooperates, defects } = es.tape

describe('indexFromPointer', () => {
  test('maps a horizontal position to a move slot', () => {
    expect(indexFromPointer(0, 400, 200)).toBe(0)
    expect(indexFromPointer(399.9, 400, 200)).toBe(199)
    expect(indexFromPointer(201, 400, 200)).toBe(100)
  })

  test('clamps positions outside the strip', () => {
    expect(indexFromPointer(-5, 400, 200)).toBe(0)
    expect(indexFromPointer(500, 400, 200)).toBe(199)
  })
})

const a: Action[] = ['C', 'C', 'D', 'D']
const b: Action[] = ['C', 'D', 'C', 'D']

function setup() {
  const user = userEvent.setup()
  render(
    <LocaleProvider locale="es">
      <DuelTape
        ariaLabel="duelo"
        rows={[
          { label: 'Ana', moves: a },
          { label: 'Bea', moves: b },
        ]}
      />
    </LocaleProvider>,
  )
  return user
}

describe('DuelTape', () => {
  test('labels the axis and marks the first and last move', () => {
    setup()
    expect(screen.getByText(move)).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
  })

  test('arrow keys walk through the moves and describe each one', async () => {
    const user = setup()
    await user.tab()
    await user.keyboard('{ArrowRight}')
    const tip = screen.getByRole('status')
    expect(tip).toHaveTextContent(`${move} 1`)
    expect(tip).toHaveTextContent(`Ana: ${cooperates}`)
    expect(tip).toHaveTextContent(`Bea: ${cooperates}`)
    await user.keyboard('{ArrowRight}{ArrowRight}')
    expect(tip).toHaveTextContent(`${move} 3`)
    expect(tip).toHaveTextContent(`Ana: ${defects}`)
    expect(tip).toHaveTextContent('5 · 0')
    expect(tip).toHaveTextContent('8 · 8')
  })

  test('End jumps to the last move', async () => {
    const user = setup()
    await user.tab()
    await user.keyboard('{End}')
    expect(screen.getByRole('status')).toHaveTextContent(`${move} 4`)
  })

  test('a mouse click neither focuses nor selects the tape', () => {
    setup()
    const track = screen.getByRole('group')
    const notPrevented = fireEvent.mouseDown(track)
    expect(notPrevented).toBe(false)
    expect(track).not.toHaveFocus()
  })
})
