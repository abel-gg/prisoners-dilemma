export const SECTIONS = [
  { id: 'dilema', title: 'El dilema' },
  { id: 'torneo', title: 'El torneo de 1980' },
  { id: 'estrategias', title: 'Las estrategias' },
  { id: 'simulacion', title: 'Simulación del torneo' },
  { id: 'analisis', title: 'Qué hace ganar a una estrategia' },
  { id: 'evolucion', title: 'Evolución' },
  { id: 'segundo-torneo', title: 'El segundo torneo' },
  { id: 'fuentes', title: 'Fuentes y notas' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']
