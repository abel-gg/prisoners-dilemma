import type { StrategyCopy } from '../es/strategies'

export const strategies: Record<string, StrategyCopy> = {
  'tit-for-tat': {
    name: 'Tit for Tat',
    author: 'Anatol Rapoport',
    rule: 'Cooperates on the first move, then repeats whatever the opponent did on the previous one.',
  },
  'tideman-chieruzzi': {
    name: 'Tideman and Chieruzzi',
    author: 'T. Nicolaus Tideman and Paula Chieruzzi',
    rule: 'Plays like Tit for Tat, but answers each new defection with a run of retaliation one move longer than the last. When it is well ahead and the opponent seems willing to cooperate, it offers a “fresh start”: it cooperates twice and forgets its record of retaliations. Defects on the last two moves.',
    notes:
      'Reconstruction as interpreted by Axelrod-Python. A fresh start requires being at least 10 points ahead, the opponent having just cooperated, at least 10 moves left, 20 moves since the previous one, and the opponent’s defections lying 3 standard deviations away from a 50/50 split. As in the library, the defection count resets at each fresh start while the test uses the total number of moves.',
  },
  nydegger: {
    name: 'Nydegger',
    author: 'Rudy Nydegger',
    rule: 'Plays Tit for Tat on the first two moves; on the third it defects if the opponent opened with a defection followed by a cooperation. From the fourth move it encodes the last three rounds as a number A between 0 and 63 and defects only if A is in a fixed list of 19 values.',
    notes:
      'Each round scores 0 (both cooperate), 1 (only it defects), 2 (only the opponent defects) or 3 (both defect). A = 16 × last + 4 × second to last + third to last. List: 1, 6, 7, 17, 22, 23, 26, 29, 30, 31, 33, 38, 39, 45, 49, 54, 55, 58, 61.',
  },
  grofman: {
    name: 'Grofman',
    author: 'Bernard Grofman',
    rule: 'Cooperates if both players made the same move last time. If they differed, it cooperates with probability 2/7.',
  },
  shubik: {
    name: 'Shubik',
    author: 'Martin Shubik',
    rule: 'Cooperates as long as the opponent does. When the opponent defects after it cooperated, it answers with a run of defections that gets one move longer each time: one the first time, two the second, and so on. Then it goes back to cooperating.',
    notes:
      'During a retaliation run it ignores what the opponent does. Interpretation of Shubik’s (1970) description following the Axelrod-Python reconstruction.',
  },
  'stein-rapoport': {
    name: 'Stein and Rapoport',
    author: 'William Stein and Amnon Rapoport',
    rule: 'Cooperates on the first four moves, then plays Tit for Tat. Every 15 moves it runs a chi-squared test on the opponent’s moves: if it cannot rule out that the opponent plays at random, it defects until the next check. Defects on the last two moves.',
    notes:
      'The original description also mentions a check for alternation (CD/DC) that the Axelrod-Python reconstruction does not implement; neither does this one.',
  },
  friedman: {
    name: 'Friedman',
    author: 'James W. Friedman',
    rule: 'Cooperates until the opponent defects for the first time, then defects for ever. Also known as Grudger.',
  },
  davis: {
    name: 'Davis',
    author: 'Morton Davis',
    rule: 'Cooperates on the first 10 moves. After that it always defects if the opponent has ever defected, those first 10 moves included; otherwise it cooperates.',
  },
  graaskamp: {
    name: 'Graaskamp',
    author: 'James Graaskamp',
    rule: 'Plays Tit for Tat for 50 moves, defects on move 51 to probe the opponent, and returns to Tit for Tat until move 56. After that: if the opponent looks random it always defects; if the opponent plays like Tit for Tat or like itself it keeps playing Tit for Tat; otherwise it cooperates, with an occasional defection every 5 to 15 moves.',
    notes:
      'The original part that identified the opponent “by analogy” is unknown. Like Axelrod-Python, a chi-squared test (α = 0.05) detects random opponents, and the clone check is an assumption. A side effect of the library is reproduced too: the occasional defection is only checked in the last branch, so it may never happen again.',
  },
  downing: {
    name: 'Downing',
    author: 'Leslie Downing',
    rule: 'Treats the opponent as a black box: it estimates how likely the opponent is to cooperate after it cooperates and after it defects, and on every move picks the option with the higher expected payoff. Opens with two defections.',
    notes:
      'Axelrod-Python reconstruction. The two opening defections come from an external presentation, not from the paper. How the estimates start (a “phantom” cooperation on move 2) and the denominators are the library’s assumptions. When both expected payoffs are equal it flips its last move.',
  },
  feld: {
    name: 'Feld',
    author: 'Scott Feld',
    rule: 'Always answers a defection with a defection. After an opponent cooperation it cooperates with a probability that starts at 1 and falls gradually to 0.5 by move 200.',
    notes:
      'The original description does not say how the probability falls; the linear decline is an assumption of the Axelrod-Python reconstruction.',
  },
  joss: {
    name: 'Joss',
    author: 'Johann Joss',
    rule: 'Like Tit for Tat, but after an opponent cooperation it defects by surprise 10% of the time. It always answers a defection with a defection.',
  },
  tullock: {
    name: 'Tullock',
    author: 'Gordon Tullock',
    rule: 'Cooperates on the first 11 moves. After that it cooperates at random, 10 percentage points less often than the opponent did over its last 10 moves.',
    notes:
      'Axelrod-Python interpretation: probability of cooperating = max(0, share of opponent cooperations over its last 10 moves − 0.10).',
  },
  anonymous: {
    name: 'Anonymous',
    author: 'Graduate student (name withheld)',
    rule: 'On each move it cooperates with a probability drawn at random between 30% and 70%.',
    notes:
      'The original description is incomplete. Like Axelrod-Python, only its last part is used: the cooperation probability is drawn on every move between 0.3 and 0.7.',
  },
  random: {
    name: 'Random',
    author: 'Added by Axelrod',
    rule: 'Cooperates or defects at random, each with probability 1/2. Axelrod included it as a baseline.',
  },
  'tit-for-two-tats': {
    name: 'Tit for Two Tats',
    author: 'John Maynard Smith (second tournament)',
    rule: 'Cooperates unless the opponent defected on both of the last two moves. More forgiving than Tit for Tat.',
    notes:
      'It did not enter the first tournament. Axelrod pointed out that it would have won had anyone submitted it. John Maynard Smith entered it in the second tournament, where it finished 24th.',
  },
  'revised-downing': {
    name: 'Revised Downing',
    author: 'Leslie Downing (second tournament)',
    rule: 'The same idea as Downing (estimate how the opponent responds to cooperation and to defection), but it opens by cooperating and decides with fixed thresholds based on two estimates: how often the opponent cooperates after it cooperates, and after it defects.',
    notes:
      'It did not enter the first tournament. Axelrod pointed out that a revised Downing that opened by cooperating would have won. This is the version Downing entered in the second tournament, reconstructed by Axelrod-Python from the original Fortran code.',
  },
  'all-c': {
    name: 'Always Cooperate (ALL-C)',
    author: 'Baseline',
    rule: 'Cooperates on every move, whatever the opponent does.',
  },
  'all-d': {
    name: 'Always Defect (ALL-D)',
    author: 'Baseline',
    rule: 'Defects on every move, whatever the opponent does.',
  },
}
