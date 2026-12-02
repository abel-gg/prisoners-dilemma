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

export const anchorOf = (id: SectionId) => id.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
