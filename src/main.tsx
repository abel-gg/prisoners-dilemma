import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/inter-tight'
import './styles/base.css'
import App from './App.tsx'
import { LocaleProvider } from './i18n/LocaleProvider'
import { detectLocale, localeFromPath, STORAGE_KEY } from './i18n/locale'

function storedLocale(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

// Built pages live at /es/ and /en/; the dev server serves the app at / as well.
const locale =
  localeFromPath(location.pathname) ??
  detectLocale(storedLocale(), navigator.languages ?? [navigator.language])

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <LocaleProvider locale={locale}>
      <App />
    </LocaleProvider>
  </StrictMode>
)

// Prerendered pages are hydrated; the dev server renders from scratch.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
