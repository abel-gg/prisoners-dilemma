import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LanguageToggle } from './LanguageToggle'
import { LocaleProvider, useCopy } from '../i18n/LocaleProvider'

function Title() {
  return <h1>{useCopy().page.title}</h1>
}

test('switches the page language and the document language', async () => {
  const user = userEvent.setup()
  render(
    <LocaleProvider initial="es">
      <LanguageToggle />
      <Title />
    </LocaleProvider>,
  )
  expect(screen.getByRole('heading')).toHaveTextContent('El dilema del prisionero')
  await user.click(screen.getByRole('button', { name: 'EN' }))
  expect(screen.getByRole('heading')).toHaveTextContent('The Prisoner’s Dilemma')
  expect(document.documentElement.lang).toBe('en')
  expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
})
