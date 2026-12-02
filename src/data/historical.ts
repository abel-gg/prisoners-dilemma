import { AXELROD_PAYOFFS, type Payoffs } from '../engine/payoffs'

export interface Source {
  /** Short reference shown next to a figure. */
  short: string
  /** Full bibliographic reference. */
  full: string
  url?: string
}

export const SOURCES = {
  axelrod1980a: {
    short: 'Axelrod (1980a)',
    full: 'Axelrod, R. (1980). Effective Choice in the Prisoner’s Dilemma. Journal of Conflict Resolution, 24(1), 3–25.',
    url: 'https://www.jstor.org/stable/173932',
  },
  axelrod1980b: {
    short: 'Axelrod (1980b)',
    full: 'Axelrod, R. (1980). More Effective Choice in the Prisoner’s Dilemma. Journal of Conflict Resolution, 24(3), 379–403.',
  },
  axelrod1984: {
    short: 'Axelrod (1984)',
    full: 'Axelrod, R. (1984). The Evolution of Cooperation. New York: Basic Books.',
  },
  dawkins1989: {
    short: 'Dawkins (1989)',
    full: 'Dawkins, R. (1989). The Selfish Gene (2nd ed.), ch. 12, “Nice guys finish first”. Oxford: Oxford University Press.',
  },
  rapoport2015: {
    short: 'Rapoport, Seale & Colman (2015)',
    full: 'Rapoport, A., Seale, D. A., & Colman, A. M. (2015). Is Tit-for-Tat the Answer? On the Conclusions Drawn from Axelrod’s Tournaments. PLOS ONE, 10(7), e0134128.',
    url: 'https://doi.org/10.1371/journal.pone.0134128',
  },
  axelrodPython: {
    short: 'Axelrod-Python',
    full: 'The Axelrod project developers. Axelrod: a research tool for the Iterated Prisoner’s Dilemma.',
    url: 'https://github.com/Axelrod-Python/Axelrod',
  },
  axelrodPythonFirst: {
    short: 'Axelrod-Python, “Running Axelrod’s First Tournament”',
    full: 'The Axelrod project developers. Running Axelrod’s First Tournament (documentation tutorial).',
    url: 'https://axelrod.readthedocs.io/en/latest/tutorials/running_axelrods_first_tournament/index.html',
  },
  knight2019: {
    short: 'Knight (2019)',
    full: 'Knight, V. (2019). Not reproducing Axelrod’s first tournament (blog post).',
    url: 'https://vknight.org/blog/posts/reproducing-axelrods-first-tournament/',
  },
} satisfies Record<string, Source>

export interface HistoricalEntry {
  id: string
  rank: number
  /** Average score per 200-move match. */
  score: number
  source: Source
  verified: boolean
}

/**
 * Published ranking of the first tournament (Axelrod 1980a), checked against
 * table 2 of Rapoport, Seale & Colman (2015), which reproduces it.
 */
const RANKING: [id: string, score: number][] = [
  ['tit-for-tat', 504],
  ['tideman-chieruzzi', 500],
  ['nydegger', 486],
  ['grofman', 482],
  ['shubik', 481],
  ['stein-rapoport', 478],
  ['friedman', 473],
  ['davis', 472],
  ['graaskamp', 401],
  ['downing', 391],
  ['feld', 328],
  ['joss', 304],
  ['tullock', 301],
  ['anonymous', 282],
  ['random', 276],
]

export const FIRST_TOURNAMENT_PUBLISHED: HistoricalEntry[] = RANKING.map(([id, score], i) => ({
  id,
  rank: i + 1,
  score,
  source: SOURCES.rapoport2015,
  verified: true,
}))

export const TOURNAMENT_SETUP: {
  rounds: number
  repetitions: number
  payoffs: Payoffs
  source: Source
  verified: boolean
} = {
  rounds: 200,
  repetitions: 5,
  payoffs: AXELROD_PAYOFFS,
  // 200 moves and payoffs: Rapoport, Seale & Colman (2015).
  // Five repetitions: Axelrod-Python documentation, citing Axelrod (1980a).
  source: SOURCES.axelrodPythonFirst,
  verified: true,
}
