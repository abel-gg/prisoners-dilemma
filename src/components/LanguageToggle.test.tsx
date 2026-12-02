import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LanguageToggle } from './LanguageToggle'
import { LocaleProvider } from '../i18n/LocaleProvider'

test('links to the other language and marks the current one', () => {
  render(
    <LocaleProvider locale="es">
      <LanguageToggle />
    </LocaleProvider>,
  )
  expect(screen.getByText('ES')).toHaveAttribute('aria-current', 'page')
  expect(screen.getByRole('link', { name: 'EN' })).toHaveAttribute('href', '../en/')
  expect(screen.getByRole('link', { name: 'EN' })).toHaveAttribute('hreflang', 'en')
})

test('remembers the chosen language for the next visit', async () => {
  const user = userEvent.setup()
  render(
    <LocaleProvider locale="es">
      <LanguageToggle />
    </LocaleProvider>,
  )
  const link = screen.getByRole('link', { name: 'EN' })
  link.addEventListener('click', (e) => e.preventDefault())
  await user.click(link)
  expect(localStorage.getItem('locale')).toBe('en')
})

test('sets the document language', () => {
  render(
    <LocaleProvider locale="en">
      <LanguageToggle />
    </LocaleProvider>,
  )
  expect(document.documentElement.lang).toBe('en')
})

test('the current language is not a link, so selecting it again does not reload the page', () => {
  render(
    <LocaleProvider locale="en">
      <LanguageToggle />
    </LocaleProvider>,
  )
  expect(screen.queryByRole('link', { name: 'EN' })).toBeNull()
  expect(screen.getAllByRole('link')).toHaveLength(1)
})
