import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { LocaleProvider } from './i18n/LocaleProvider'
import type { Locale } from './i18n/locale'

/** Renders the page for one language to static HTML at build time. */
export function render(locale: Locale): string {
  return renderToString(
    <StrictMode>
      <LocaleProvider locale={locale}>
        <App />
      </LocaleProvider>
    </StrictMode>,
  )
}
