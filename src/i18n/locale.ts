export const LOCALES = ['es', 'en'] as const
export type Locale = (typeof LOCALES)[number]

export const STORAGE_KEY = 'locale'

const isLocale = (v: unknown): v is Locale => LOCALES.includes(v as Locale)

/**
 * Initial language: a stored choice if valid; otherwise Spanish for Spanish
 * browsers and English for any other language; Spanish if the browser says nothing.
 */
export function detectLocale(stored: string | null, browser: readonly string[]): Locale {
  if (isLocale(stored)) return stored
  if (browser.length === 0) return 'es'
  return browser[0].toLowerCase().startsWith('es') ? 'es' : 'en'
}

/** Language named by the URL (`/es/`, `/en/`, also under a sub-path), or null. */
export function localeFromPath(pathname: string): Locale | null {
  const segment = pathname.split('/').find(isLocale)
  return segment ?? null
}
