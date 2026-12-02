import type { SectionId } from '../../sections/sections'

export const page = {
  title: 'El dilema del prisionero y el torneo de Axelrod',
  kicker: 'Teoría de juegos · Ensayo interactivo',
  dek: 'En 1980, Robert Axelrod invitó a especialistas de varias disciplinas a enfrentar sus estrategias en un dilema del prisionero repetido. Ganó la más sencilla. Esta página reconstruye aquel torneo, permite repetirlo y examina qué se puede concluir de él.',
  footer:
    'Simulación propia. Las estrategias siguen las descripciones publicadas por Axelrod y las reconstrucciones de la biblioteca Axelrod-Python; las diferencias se explican en «Fuentes y notas».',
  tocTitle: 'Índice',
  tocLabel: 'Índice',
  placeholder: 'En preparación.',
}

export const sections: Record<SectionId, { title: string; anchor: string }> = {
  dilemma: { title: 'El dilema', anchor: 'dilema' },
  tournament: { title: 'El torneo de 1980', anchor: 'torneo' },
  strategies: { title: 'Las estrategias', anchor: 'estrategias' },
  simulation: { title: 'Simulación del torneo', anchor: 'simulacion' },
  analysis: { title: 'Qué hace ganar a una estrategia', anchor: 'analisis' },
  evolution: { title: 'Evolución', anchor: 'evolucion' },
  secondTournament: { title: 'El segundo torneo', anchor: 'segundo-torneo' },
  sources: { title: 'Fuentes y notas', anchor: 'fuentes' },
}

export const sourceNote = {
  prefix: 'Fuente',
  unverified: 'dato pendiente de verificación',
}
