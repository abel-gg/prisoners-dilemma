import { expect, test } from 'vitest'
import { render } from './entry-server'

test('prerenders the Spanish page with Spanish copy', () => {
  const html = render('es')
  expect(html).toContain('El dilema del prisionero')
  expect(html).toContain('Las cuatro casillas')
  expect(html).not.toContain('The four boxes')
})

test('prerenders the English page with English copy', () => {
  const html = render('en')
  expect(html).toContain('The Prisoner’s Dilemma')
  expect(html).toContain('The four boxes')
})

test('the language switch links to the other version', () => {
  expect(render('es')).toMatch(/<a[^>]*href="\.\.\/en\/"/)
  expect(render('en')).toMatch(/<a[^>]*href="\.\.\/es\/"/)
})

test('the client hydrates the prerendered page without mismatches', async () => {
  const { hydrateRoot } = await import('react-dom/client')
  const { act } = await import('react')
  const { vi } = await import('vitest')
  const { LocaleProvider } = await import('./i18n/LocaleProvider')
  const { default: App } = await import('./App')
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  const container = document.createElement('div')
  container.innerHTML = render('es')
  document.body.appendChild(container)
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {})
  await act(async () => {
    hydrateRoot(
      container,
      <LocaleProvider locale="es">
        <App />
      </LocaleProvider>,
    )
  })
  expect(errors.mock.calls.map((c) => String(c[0]).slice(0, 400))).toEqual([])
  errors.mockRestore()
  container.remove()
})
