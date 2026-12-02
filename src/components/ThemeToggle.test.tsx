import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeToggle } from './ThemeToggle'
import { LocaleProvider } from '../i18n/LocaleProvider'
import { es } from '../content/es'

test('switches the page theme and remembers it', async () => {
  const user = userEvent.setup()
  document.documentElement.dataset.theme = 'light'
  render(
    <LocaleProvider initial="es">
      <ThemeToggle />
    </LocaleProvider>,
  )
  await user.click(screen.getByRole('button', { name: es.page.theme.dark }))
  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(localStorage.getItem('theme')).toBe('dark')
  expect(screen.getByRole('button', { name: es.page.theme.dark })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})
