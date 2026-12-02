import { SOURCES, type Source } from './historical'

export interface PublishedFact<T> {
  value: T
  source: Source
  verified: boolean
}

/** Published facts about the second tournament. It is cited, not simulated. */
export const SECOND_TOURNAMENT = {
  entrants: { value: 62, source: SOURCES.rapoport2015, verified: true },
  /** Including RANDOM. */
  totalPrograms: { value: 63, source: SOURCES.rapoport2015, verified: true },
  /** Match length was drawn at random to remove end-game effects. */
  randomMatchLength: { value: true, source: SOURCES.rapoport2015, verified: true },
  winner: { value: 'tit-for-tat', source: SOURCES.rapoport2015, verified: true },
  /** Rank of Tit for Two Tats, entered by John Maynard Smith. */
  titForTwoTatsRank: { value: 24, source: SOURCES.axelrodPython, verified: true },
} satisfies Record<string, PublishedFact<unknown>>
