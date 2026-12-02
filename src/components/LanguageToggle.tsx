import type { MouseEvent } from 'react'
import { useLocale } from '../i18n/LocaleProvider'
import { LOCALES, STORAGE_KEY } from '../i18n/locale'

/** The section whose top has passed the upper third of the viewport, if any. */
function sectionInView(): string | null {
  const line = window.innerHeight / 3
  let current: string | null = null
  for (const section of document.querySelectorAll<HTMLElement>('section.band[id]')) {
    if (section.getBoundingClientRect().top <= line) current = section.id
  }
  return current
}

/** Links between the language versions. The choice is remembered for the root redirect. */
export function LanguageToggle() {
  const { locale, copy } = useLocale()
  const follow = (l: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      // Storage can be unavailable (private mode); the link still works.
    }
    // Section anchors are the same in every language, so the reader lands where they were.
    const section = sectionInView()
    e.currentTarget.setAttribute('href', `../${l}/${section ? `#${section}` : ''}`)
  }
  return (
    <nav className="segmented" aria-label={copy.page.languageLabel}>
      {LOCALES.map((l) =>
        l === locale ? (
          <span key={l} lang={l} aria-current="page">
            {l.toUpperCase()}
          </span>
        ) : (
          <a key={l} href={`../${l}/`} hrefLang={l} lang={l} onClick={follow(l)}>
            {l.toUpperCase()}
          </a>
        ),
      )}
    </nav>
  )
}
