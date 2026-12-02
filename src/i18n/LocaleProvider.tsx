import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { en } from '../content/en'
import { es, type Copy } from '../content/es'
import { detectLocale, STORAGE_KEY, type Locale } from './locale'

const DICTIONARIES: Record<Locale, Copy> = { es, en }

interface LocaleContextValue {
  locale: Locale
  setLocale(locale: Locale): void
  copy: Copy
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function readStored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

export function LocaleProvider({ children, initial }: { children: ReactNode; initial?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(
    () => initial ?? detectLocale(readStored(), navigator.languages ?? [navigator.language]),
  )
  const copy = DICTIONARIES[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = copy.page.documentTitle
  }, [locale, copy])

  const setLocale = (next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this visit only.
    }
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, copy }}>{children}</LocaleContext.Provider>
  )
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used inside LocaleProvider')
  return ctx
}

/** Shortcut for components that only read text. */
export const useCopy = (): Copy => useLocale().copy
