export const THEMES = ['light', 'dark'] as const
export type Theme = (typeof THEMES)[number]

export const THEME_STORAGE_KEY = 'theme'

const isTheme = (v: unknown): v is Theme => THEMES.includes(v as Theme)

export function detectTheme(stored: string | null, systemPrefersDark: boolean): Theme {
  if (isTheme(stored)) return stored
  return systemPrefersDark ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
}

export function currentTheme(): Theme {
  const t = document.documentElement.dataset.theme
  return isTheme(t) ? t : 'light'
}
