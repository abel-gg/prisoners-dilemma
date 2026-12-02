import { useLocale } from '../i18n/LocaleProvider'
import { LOCALES } from '../i18n/locale'

export function LanguageToggle() {
  const { locale, setLocale, copy } = useLocale()
  return (
    <div className="segmented" role="group" aria-label={copy.page.languageLabel}>
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={locale === l}
          onClick={() => setLocale(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
