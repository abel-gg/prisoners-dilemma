import { strategies } from './strategies'

export const LOCALE = 'es-ES'

export const formatNumber = (x: number, maximumFractionDigits = 1) =>
  x.toLocaleString(LOCALE, { maximumFractionDigits })

export function strategyName(id: string): string {
  return strategies[id]?.name ?? id
}
