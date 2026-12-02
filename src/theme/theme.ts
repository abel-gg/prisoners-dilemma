export const THEMES = ['light', 'dark'] as const
export type Theme = (typeof THEMES)[number]

export const THEME_STORAGE_KEY = 'theme'

const isTheme = (v: unknown): v is Theme => THEMES.includes(v as Theme)

/** A stored choice if valid; otherwise the system preference. */
export function detectTheme(stored: string | null, systemPrefersDark: boolean): Theme {
  if (isTheme(stored)) return stored
  return systemPrefersDark ? 'dark' : 'light'
}

/** Applies a theme to the document. The colour tokens follow `color-scheme`. */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
}

export function currentTheme(): Theme {
  const t = document.documentElement.dataset.theme
  return isTheme(t) ? t : 'light'
}
