import type { Observation } from '../../engine/observations'
import type { SectionId } from '../../sections/sections'
import type { Copy } from '../es'
import { article } from './article'
import { strategies } from './strategies'

const NUMBER_LOCALE = 'en-GB'
const number = (x: number, digits = 1) =>
  x.toLocaleString(NUMBER_LOCALE, { maximumFractionDigits: digits })
const name = (id: string) => strategies[id]?.name ?? id

const ordinal = (n: number) => {
  const words = [
    'first',
    'second',
    'third',
    'fourth',
    'fifth',
    'sixth',
    'seventh',
    'eighth',
    'ninth',
    'tenth',
  ]
  if (n <= words.length) return words[n - 1]
  const suffix =
    n % 10 === 1 && n % 100 !== 11
      ? 'st'
      : n % 10 === 2 && n % 100 !== 12
        ? 'nd'
        : n % 10 === 3 && n % 100 !== 13
          ? 'rd'
          : 'th'
  return `${n}${suffix}`
}

export const en: Copy = {
  numberLocale: NUMBER_LOCALE,
  number,
  fixed: (x: number) =>
    x.toLocaleString(NUMBER_LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  name,
  strategies,
  ...article,
  list: (items: string[]) =>
    new Intl.ListFormat('en-GB', { style: 'long', type: 'conjunction' }).format(items),
  details: 'Details',

  meta: {
    description:
      'An interactive essay on the prisoner’s dilemma and Robert Axelrod’s 1980 tournament: the rules of the game, the fifteen strategies, a rerun of the tournament and its evolution.',
    ogLocale: 'en_GB',
    ogLocaleAlternate: 'es_ES',
  },

  page: {
    documentTitle: 'The Prisoner’s Dilemma and Axelrod’s tournament',
    title: 'The Prisoner’s Dilemma',
    dek: 'If both cooperate, both do well. But defecting pays more, whatever the other player does. Robert Axelrod invited experts to send a program that would play this two hundred times against each of the others. Fourteen replied, and the simplest one won.',
    languageLabel: 'Language',
    theme: { label: 'Theme', light: 'Light', dark: 'Dark' },
    navLabel: 'Sections',
    placeholder: 'This part is not written yet.',
    footer:
      'Our own simulation. The strategies follow Axelrod’s descriptions and the reconstructions in the Axelrod-Python library; the differences are explained under “Sources and notes”.',
  },

  sections: {
    dilemma: 'The game',
    tournament: 'The 1980 tournament',
    strategies: 'The fifteen programs',
    simulation: 'Rerun the tournament',
    analysis: 'Why it won',
    evolution: 'Evolution',
    secondTournament: 'The second tournament',
    sources: 'Sources and notes',
  } satisfies Record<SectionId, string>,

  sourceNote: {
    prefix: 'Source',
    unverified: 'not yet verified',
  },

  matrix: {
    you: 'You',
    opponent: 'Opponent',
    cooperate: 'You cooperate',
    defect: 'You defect',
    legend: 'Your points · theirs',
    quadrants: {
      CC: 'Both cooperate',
      CD: 'You cooperate, they defect',
      DC: 'You defect, they cooperate',
      DD: 'Both defect',
    },
    cellLabel: (situation: string, you: number, opponent: number) =>
      `${situation}: ${you} for you, ${opponent} for the opponent`,
  },

  heroDuel: {
    title: 'Tit for Tat against Joss, 200 moves',
    caption:
      'One sample game. Joss defects out of the blue, Tit for Tat hits back, and the retaliation bounces between them until another surprise from Joss leaves both defecting to the end.',
  },

  tape: {
    move: 'Move',
    cooperates: 'cooperates',
    defects: 'defects',
    points: 'Points',
    total: 'Running total',
    hint: 'Hover or use the arrow keys to inspect each move',
  },

  dilemma: {
    paragraphs: [
      'The four boxes at the top of the page are the whole game. Two players choose at the same time, without talking, whether to cooperate or defect, and each box says how many points each of them gets. These are the values Axelrod used in both of his tournaments.',
      'Played once, the arithmetic is short and not very encouraging. If the other player cooperates, defecting gets you 5 instead of 3; if they defect, it gets you 1 instead of 0. So you defect. They do the same sum, and you walk away with a point each when you could have had three.',
      'The numbers are not arbitrary. For there to be a dilemma, the temptation to defect (5) has to beat the reward for cooperating (3), which has to beat the punishment when both defect (1), which has to beat the payoff for cooperating alone (0). Axelrod added one more condition: two rewards (6) must be worth more than a temptation and a sucker’s payoff together (5). Otherwise two players would do better by taking turns exploiting each other.',
      'Things get interesting when the game is repeated against the same opponent. A defection today can be expensive tomorrow, and cooperating starts to make sense. Axelrod called this *the shadow of the future*.',
      'But if both players know how many rounds are left, the last one is a one-off game again, where defecting pays. So it pays in the one before as well, and the argument unravels back to the first move. In the 1980 tournament the length was announced, two hundred moves, and two of the programs always defected on the last two. In the second tournament Axelrod stopped announcing it.',
    ],
  },

  play: {
    title: 'Try it',
    intro:
      'Pick an opponent and play as many rounds as you like. When you stop you will see what the two of you would have made by cooperating all along.',
    opponentLabel: 'Opponent',
    cooperate: 'Cooperate',
    defect: 'Defect',
    finish: 'Stop here',
    restart: 'New game',
    you: 'You',
    round: 'Round',
    empty: 'You have not played yet.',
    historyLabel: 'Move history',
    summary: (rounds: number, you: number, opponent: number, cooperative: number) =>
      `${rounds === 1 ? 'One round' : `${rounds} rounds`}: ${you} points for you and ${opponent} for your opponent. Cooperating throughout, each of you would have made ${cooperative}.`,
    opponents: ['tit-for-tat', 'friedman', 'joss', 'all-d', 'random'],
  },

  observation(o: Observation): string {
    switch (o.kind) {
      case 'winner':
        return `${name(o.id)} wins with ${number(o.score)} points per match, and it ${o.nice ? 'never defects first' : 'does defect first'}.`
      case 'top8Nice': {
        const base = `${o.niceCount} of the top eight never defect before their opponent.`
        return o.firstNotNice
          ? `${base} The highest-ranked one that does is ${name(o.firstNotNice.id)}, in ${ordinal(o.firstNotNice.rank)} place.`
          : base
      }
      case 'vsPublished':
        return o.titForTatRank === 1
          ? `With the 1980 settings Tit for Tat wins, as it did in the original. ${o.sameRankCount} of the ${o.total} strategies keep their published rank.`
          : `With the 1980 settings Tit for Tat comes ${ordinal(o.titForTatRank)}; in the original it won. Only ${o.sameRankCount} of the ${o.total} strategies keep their published rank.`
    }
  },
}
