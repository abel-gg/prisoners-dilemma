import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { en } from '../content/en'
import { es, type Copy } from '../content/es'
import type { Locale } from './locale'

const DICTIONARIES: Record<Locale, Copy> = { es, en }

interface LocaleContextValue {
  locale: Locale
  copy: Copy
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

/** The language is fixed per page: each one lives at its own URL (`/es/`, `/en/`). */
export function LocaleProvider({ children, locale }: { children: ReactNode; locale: Locale }) {
  const copy = DICTIONARIES[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = copy.page.documentTitle
  }, [locale, copy])

  return <LocaleContext.Provider value={{ locale, copy }}>{children}</LocaleContext.Provider>
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used inside LocaleProvider')
  return ctx
}

/** Shortcut for components that only read text. */
export const useCopy = (): Copy => useLocale().copy
