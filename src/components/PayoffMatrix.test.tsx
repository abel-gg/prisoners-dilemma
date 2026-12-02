import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PayoffMatrix } from './PayoffMatrix'
import { LocaleProvider } from '../i18n/LocaleProvider'

function setup(props: Parameters<typeof PayoffMatrix>[0]) {
  return render(
    <LocaleProvider locale="es">
      <PayoffMatrix {...props} />
    </LocaleProvider>,
  )
}

test('marks the last result as the current cell and dims the rest', () => {
  setup({ size: 'small', highlight: ['D', 'D'], pulseKey: 1 })
  const cells = screen.getAllByRole('listitem')
  const current = cells.filter((c) => c.getAttribute('aria-current') === 'true')
  expect(current).toHaveLength(1)
  expect(current[0]).toHaveClass('q-DD')
  expect(screen.getByRole('list')).toHaveClass('has-active')
})

test('without a result nothing is marked or dimmed', () => {
  setup({ size: 'small' })
  expect(screen.getAllByRole('listitem').some((c) => c.hasAttribute('aria-current'))).toBe(false)
  expect(screen.getByRole('list')).not.toHaveClass('has-active')
})

test('a new move replays the animation even when the result repeats', () => {
  const { rerender } = setup({ size: 'small', highlight: ['C', 'C'], pulseKey: 1 })
  const before = screen.getByRole('listitem', { current: true })
  rerender(
    <LocaleProvider locale="es">
      <PayoffMatrix size="small" highlight={['C', 'C']} pulseKey={2} />
    </LocaleProvider>,
  )
  expect(screen.getByRole('listitem', { current: true })).not.toBe(before)
})
