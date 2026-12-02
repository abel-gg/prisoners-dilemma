import type { article as es } from '../es/article'

const ordinal = (n: number) =>
  ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'][n - 1] ?? `${n}th`

export const article: typeof es = {
  tournament: {
    paragraphs: [
      'Robert Axelrod, a political scientist at the University of Michigan, wanted to know what strategy pays in a repeated prisoner’s dilemma. Instead of working it out on paper, he invited game theorists from very different fields to send in a computer program that would play it. Fourteen did. The results were published in 1980.',
      'The rules were simple. Each program met every other one, plus a copy of itself and Random, which cooperated or defected at random. Each match lasted two hundred moves, and everyone knew that in advance. On every move a program could look at everything that had happened in that match, and nothing else: not the opponent’s name, not what had gone on in other matches.',
      'The score was the average number of points per match. Two programs that always cooperate get 600 each; two that always defect, 200. The tournament was played five times to smooth out the luck of the programs that used chance.',
      'Some entries were elaborate: they estimated the opponent’s responses statistically, tested whether it was playing at random, or decided from a lookup table. The simplest of them all won. Tit for Tat, sent in by Anatol Rapoport, cooperates on the first move and then repeats whatever the opponent just did. It averaged 504 points.',
    ],
    setup: {
      title: 'The tournament in numbers',
      rows: [
        ['Entrants', '14 programs plus Random'],
        ['Format', 'Round robin, including against themselves'],
        ['Length', '200 moves per match, announced'],
        ['Repetitions', '5'],
        ['Payoffs R · T · P · S', '3 · 5 · 1 · 0'],
        ['Always cooperating', '600 points'],
        ['Always defecting', '200 points'],
        ['Winner', 'Tit for Tat, 504 points'],
      ] as [string, string][],
    },
  },

  strategyList: {
    intro: [
      'These are the fifteen programs in the order they finished. The bar is the average score Axelrod published; the thin mark, the 600 points two programs get by always cooperating.',
    ],
    reconstructed: (n: number) =>
      `Most can be programmed straight from their descriptions. ${n} are reconstructions: the original descriptions were incomplete and some details had to be assumed, as each entry explains. They follow the reconstructions in the Axelrod-Python research library.`,
    rank: 'Rank',
    points: (n: number) => `${n} points`,
    reconstructedBadge: 'Reconstructed',
    assumptions: 'Assumptions in the reconstruction',
    extrasTitle: 'Four that did not take part',
    extrasIntro:
      'For comparison: two strategies Axelrod said would have won, and two extremes as baselines.',
    scaleLabel: 'Mutual cooperation: 600',
  },

  simulation: {
    paragraphs: [
      'Here you can play the tournament again. The starting values reproduce the 1980 one: the fifteen strategies, two hundred moves and five repetitions.',
      'The result does not match the published one. In this reconstruction Tit for Tat does not win: it usually comes third or fourth, behind Stein and Rapoport and Grofman. The Axelrod-Python library, with its own implementation, gets the same. Most likely the reconstructions do not exactly match programs whose code was lost, and five repetitions are not enough to separate the top eight, which end up about 30 points apart.',
      'The map shows every match: the row is the one scoring, the column its opponent. Click a cell to see that match move by move.',
    ],
    controls: {
      title: 'Settings',
      rounds: 'Moves per match',
      repetitions: 'Repetitions',
      seed: 'Seed',
      strategies: 'Strategies',
      first: '1980 tournament',
      extras: 'Outside the tournament',
      all: 'All',
      none: 'None',
      run: 'Play the tournament',
      reset: 'Back to 1980',
      needTwo: 'Pick at least two strategies.',
    },
    ranking: {
      title: 'Ranking',
      rank: 'Rank',
      strategy: 'Strategy',
      score: 'Points',
      publishedRank: '1980 rank',
      publishedScore: '1980 points',
      notOriginal:
        'These are not the 1980 settings, so the published column is only a rough guide.',
    },
    heatmap: {
      title: 'Every match',
      caption:
        'Each cell: average points per match for the row against the column. The colour follows points per move: blue above 2.25 (450 in a 200-move match), red below 1.5 (300).',
      cellLabel: (a: string, b: string, score: string) => `${a} against ${b}: ${score} points`,
    },
    duel: {
      title: (a: string, b: string) => `${a} against ${b}`,
      hint: 'Click a cell in the map to see another match.',
      score: (a: number, b: number) => `${a} to ${b} points`,
      repetition: 'First repetition',
    },
  },

  analysis: {
    paragraphs: [
      'Axelrod looked for what the high-scoring strategies had in common and found four traits.',
      '**Nice.** It is never the first to defect. The top eight in the tournament all were, and none of the bottom seven was. That trait alone split the table in two.',
      '**Provocable.** If the opponent defects, it answers straight away. A player who never answers invites exploitation.',
      '**Forgiving.** Once the opponent cooperates again, it holds no grudge. Friedman was nice and provocable but never forgave, and came seventh: a single defection, even a probing one, locked it into defecting for the rest of the match.',
      '**Clear.** Its behaviour is easy to read, so cooperating with it pays. Strategies that tried to model the opponent often looked random from the outside and got defections in return.',
      'Axelrod later added a piece of advice that Dawkins takes up: do not be envious. Tit for Tat never scores more than its opponent in a match; at best it draws. It won the tournament without winning a single encounter, because it got almost everyone to cooperate with it.',
      'Axelrod also pointed out that some strategies would have won had anyone submitted them. The best known is Tit for Two Tats, more forgiving still: it only answers after two defections in a row. Another is a version of Downing that opened by cooperating. He also mentioned LOOK AHEAD, based on the tree-search techniques of chess programs, but no published description is detailed enough to rebuild it, so it is left out here.',
    ],
    live: {
      title: 'In your simulation',
      nice: 'Nice',
      notNice: 'Defects first in some match',
      record: (name: string, wins: number, ties: number, losses: number) =>
        `${name} outscores ${wins === 1 ? 'one opponent' : `${wins} opponents`}, ties with ${ties} and trails ${losses}.`,
      addExtras: 'Add Tit for Two Tats and Revised Downing',
      removeExtras: 'Remove the added strategies',
    },
  },

  evolution: {
    paragraphs: [
      'Axelrod took the tournament one step further. He imagined a population in which each strategy makes up a share of the players and, generation after generation, those that score better against the current population grow while the rest shrink.',
      'He did it with the entrants of the second tournament. Here the same calculation is applied to the first one, from the result of the simulation: it is an extension made for this page, not a published result.',
      'With the 1980 settings the first phase is fast. The seven strategies that defect first die out within about fifty generations, and all eight nice ones survive.',
      'Then something slower and less obvious happens. Among nice strategies nearly everything is cooperation, and the difference comes down to the last two moves: Stein and Rapoport and Tideman and Chieruzzi defect on them by design and squeeze a few extra points out of every opponent. That tiny edge, repeated generation after generation, brings them to almost two thirds of the population. It is a good argument for what Axelrod did in the second tournament: stop announcing when each match would end.',
    ],
    chart: {
      title: 'Share of each strategy in the population',
      x: 'Generation (log scale)',
      y: 'Share',
      extensionNote: 'Our extension, applied to the first tournament',
      extinct: (g: number) => `dies out in generation ${g}`,
      generation: (g: number) => `Generation ${g}`,
      extinctCount: (n: number) =>
        n === 1 ? 'One has already died out' : `${n} have already died out`,
      hint: 'Hover or use the arrow keys to move through the generations',
      final: 'Final share',
      generations: (n: number) => `${n} generations`,
    },
  },

  secondTournament: {
    paragraphs: [
      'Axelrod ran the tournament again with more entrants. This time everyone knew the results of the first one and Axelrod’s analysis, and the length of each match was not announced: it was decided at random, so nobody could exploit the ending.',
      'Anatol Rapoport sent in Tit for Tat again, and it won again. John Maynard Smith, the biologist who formulated the idea of an evolutionarily stable strategy, sent in Tit for Two Tats, the strategy that would have won the first round, and it came 24th: several entrants had learned the lesson and built programs that took advantage of strategies that forgave too easily.',
      'This second tournament is not simulated here, because many of its programs were never published in detail. The figures in this section are the published ones.',
    ],
    facts: {
      entrants: 'Entrants',
      entrantsValue: (n: number, total: number) => `${n} programs plus Random (${total})`,
      length: 'Length',
      lengthValue: 'Random, not announced',
      winner: 'Winner',
      titForTwoTats: 'Tit for Two Tats',
      titForTwoTatsValue: (rank: number) => `Rank ${rank}`,
    },
  },

  sources: {
    bibliography: 'Bibliography',
    notesTitle: 'Notes on method',
    notes: {
      reconstructions: (names: string) =>
        `**Reconstructions.** ${names} rely on assumptions made by the Axelrod-Python library; each entry explains which.`,
      reproduction: (tftRank: number, winner: string, same: number, total: number) =>
        `**Differences from 1980.** With the original settings and the starting seed, ${winner} wins and Tit for Tat comes ${ordinal(tftRank)}. Only ${same} of the ${total} strategies keep their published rank. The simulated scores are also higher than the published ones, especially in the lower half of the table. The original tournament code has not survived, so there is no way to tell how much of this comes from the reconstructions and how much from chance.`,
      seeds:
        '**Seeds.** All randomness comes from a seeded generator: with the same settings and seed, the result is identical in any browser. The seed of each match depends only on the main seed, the repetition and the two strategies, so adding or removing entrants does not change the other matches.',
      nice: '**Nice.** In the simulation a strategy counts as nice if it never defects before its opponent in any match, leaving out the last two moves, on which Tideman and Chieruzzi and Stein and Rapoport defected by design.',
      evolution:
        '**Evolution.** The dynamics are applied to the first tournament as an extension; Axelrod used the second.',
      hero: '**The tape on the first screen.** It is a sample game between Tit for Tat and Joss, chosen because it shows the echo of retaliation clearly. It does not come from the tournament.',
      scores:
        '**Published scores.** They come from table 2 of Rapoport, Seale and Colman (2015), which reproduces Axelrod’s (1980a). The five repetitions are recorded in the Axelrod-Python documentation, which cites the original paper.',
      lookAhead:
        '**LOOK AHEAD.** Axelrod cites it as a strategy that would have won, but there is no published rule detailed enough to rebuild it, so it is not included.',
    },
  },
}
