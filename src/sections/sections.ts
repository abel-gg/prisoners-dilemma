/** Article sections, in reading order. Titles and URL anchors live in the content layer. */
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
