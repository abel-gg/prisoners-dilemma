import { useEffect, useState } from 'react'
import { useCopy } from '../i18n/LocaleProvider'
import { applyTheme, currentTheme, THEME_STORAGE_KEY, THEMES, type Theme } from '../theme/theme'

/** Light/dark switch. The initial theme is set before render by a script in index.html. */
export function ThemeToggle() {
  const copy = useCopy().page.theme
  // Unknown during prerender; read from the document once mounted so hydration matches.
  const [theme, setTheme] = useState<Theme | null>(null)
  useEffect(() => setTheme(currentTheme()), [])

  const choose = (next: Theme) => {
    setTheme(next)
    applyTheme(next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this visit only.
    }
  }

  return (
    <div className="segmented" role="group" aria-label={copy.label}>
      {THEMES.map((t) => (
        <button key={t} type="button" aria-pressed={theme === t} onClick={() => choose(t)}>
          {copy[t]}
        </button>
      ))}
    </div>
  )
}
