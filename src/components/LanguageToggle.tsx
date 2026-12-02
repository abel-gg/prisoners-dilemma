import { useLocale } from '../i18n/LocaleProvider'
import { LOCALES, STORAGE_KEY } from '../i18n/locale'

/** Links between the language versions. The choice is remembered for the root redirect. */
export function LanguageToggle() {
  const { locale, copy } = useLocale()
  const remember = (l: string) => {
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      // Storage can be unavailable (private mode); the link still works.
    }
  }
  return (
    <nav className="segmented" aria-label={copy.page.languageLabel}>
      {LOCALES.map((l) =>
        l === locale ? (
          <span key={l} lang={l} aria-current="page">
            {l.toUpperCase()}
          </span>
        ) : (
          <a key={l} href={`../${l}/`} hrefLang={l} lang={l} onClick={() => remember(l)}>
            {l.toUpperCase()}
          </a>
        ),
      )}
    </nav>
  )
}
