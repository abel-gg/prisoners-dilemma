/** Article sections, in reading order. Titles live in the content layer. */
export const SECTION_IDS = [
  'dilemma',
  'tournament',
  'strategies',
  'simulation',
  'analysis',
  'evolution',
  'secondTournament',
  'sources',
] as const

export type SectionId = (typeof SECTION_IDS)[number]

/** Language-neutral URL anchor: secondTournament → second-tournament. */
export const anchorOf = (id: SectionId) => id.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
