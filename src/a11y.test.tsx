import { expect, test } from 'vitest'
import { render } from '@testing-library/react'
import axe from 'axe-core'
import App from './App'
import { LocaleProvider } from './i18n/LocaleProvider'
import type { Locale } from './i18n/locale'

// jsdom has no layout, so contrast is checked separately (see tokens.test.ts).
const OPTIONS: axe.RunOptions = { rules: { 'color-contrast': { enabled: false } } }

test.each<Locale>(['es', 'en'])(
  'the %s page has no accessibility violations',
  async (locale) => {
    const { container } = render(
      <LocaleProvider locale={locale}>
        <App />
      </LocaleProvider>,
    )
    const results = await axe.run(container, OPTIONS)
    const summary = results.violations.map(
      (v) => `${v.id}: ${v.help} (${v.nodes.length}) e.g. ${v.nodes[0]?.html.slice(0, 120)}`,
    )
    expect(summary).toEqual([])
  },
  30_000,
)
