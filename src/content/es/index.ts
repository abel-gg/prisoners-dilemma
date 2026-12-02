import type { Observation } from '../../engine/observations'
import type { SectionId } from '../../sections/sections'
import { article } from './article'
import { strategies } from './strategies'

const NUMBER_LOCALE = 'es-ES'
const number = (x: number, digits = 1) =>
  x.toLocaleString(NUMBER_LOCALE, { maximumFractionDigits: digits })
const name = (id: string) => strategies[id]?.name ?? id

const ORDINALS = [
  'primera',
  'segunda',
  'tercera',
  'cuarta',
  'quinta',
  'sexta',
  'séptima',
  'octava',
  'novena',
  'décima',
]
const ordinal = (n: number) => ORDINALS[n - 1] ?? `${n}.ª`

export const es = {
  numberLocale: NUMBER_LOCALE,
  number,
  fixed: (x: number) =>
    x.toLocaleString(NUMBER_LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  name,
  strategies,
  ...article,
  list: (items: string[]) =>
    new Intl.ListFormat('es-ES', { style: 'long', type: 'conjunction' }).format(items),
  details: 'Detalles',

  meta: {
    description:
      'Ensayo interactivo sobre el dilema del prisionero y el torneo de Robert Axelrod de 1980: las reglas del juego, las quince estrategias, una simulación del torneo y su evolución.',
    ogLocale: 'es_ES',
    ogLocaleAlternate: 'en_GB',
  },

  page: {
    documentTitle: 'El dilema del prisionero y el torneo de Axelrod',
    title: 'El dilema del prisionero',
    dek: 'Si los dos cooperan, ganan los dos. Pero traicionar paga más, haga lo que haga el otro. Robert Axelrod invitó a especialistas a enviar un programa que jugara a esto doscientas veces contra cada uno de los demás. Respondieron catorce y ganó el más simple.',
    languageLabel: 'Idioma',
    theme: { label: 'Tema', light: 'Claro', dark: 'Oscuro' },
    navLabel: 'Secciones',
    placeholder: 'Esta parte todavía no está escrita.',
    footer:
      'Simulación propia. Las estrategias siguen las descripciones de Axelrod y las reconstrucciones de la biblioteca Axelrod-Python; las diferencias están explicadas en «Fuentes y notas».',
  },

  sections: {
    dilemma: 'El juego',
    tournament: 'El torneo de 1980',
    strategies: 'Los quince programas',
    simulation: 'Repetir el torneo',
    analysis: 'Por qué ganó',
    evolution: 'Evolución',
    secondTournament: 'El segundo torneo',
    sources: 'Fuentes y notas',
  } satisfies Record<SectionId, string>,

  sourceNote: {
    prefix: 'Fuente',
    unverified: 'dato sin verificar',
  },

  matrix: {
    you: 'Tú',
    opponent: 'Rival',
    cooperate: 'Cooperas',
    defect: 'Traicionas',
    legend: 'Puntos para ti · para el rival',
    quadrants: {
      CC: 'Los dos cooperan',
      CD: 'Cooperas y te traicionan',
      DC: 'Traicionas a quien coopera',
      DD: 'Los dos traicionan',
    },
    cellLabel: (situation: string, you: number, opponent: number) =>
      `${situation}: ${you} para ti, ${opponent} para el rival`,
  },

  heroDuel: {
    title: 'Tit for Tat contra Joss, 200 jugadas',
    caption:
      'Una partida de ejemplo. Joss traiciona por sorpresa, Tit for Tat responde y las represalias rebotan de uno a otro hasta que otra sorpresa de Joss deja a los dos traicionando hasta el final.',
  },

  tape: {
    move: 'Jugada',
    cooperates: 'coopera',
    defects: 'traiciona',
    points: 'Puntos',
    total: 'Acumulado',
    hint: 'Pasa el ratón o usa las flechas para ver cada jugada',
  },

  dilemma: {
    paragraphs: [
      'Las cuatro casillas del principio de la página son el juego entero. Dos jugadores eligen a la vez, sin hablar entre ellos, si cooperan o traicionan, y cada casilla dice cuántos puntos se lleva cada uno. Son los valores que usó Axelrod en sus dos torneos.',
      'Si se juega una sola vez, la cuenta es corta y poco alentadora. Si el otro coopera, traicionar te da 5 en vez de 3; si traiciona, te da 1 en vez de 0. Así que traicionas. El otro hace la misma cuenta, y os lleváis un punto cada uno cuando podíais haberos llevado tres.',
      'Los números no son arbitrarios. Para que haya dilema, la tentación de traicionar (5) tiene que superar a la recompensa por cooperar (3), esta al castigo por traicionar los dos (1), y este al pago de quien coopera solo (0). Axelrod añadió otra condición: que dos recompensas (6) valgan más que una tentación y un pago del ingenuo juntos (5). Si no, a dos jugadores les saldría a cuenta turnarse para explotarse.',
      'Lo interesante empieza cuando se repite el juego con el mismo rival. Una traición hoy puede costar cara mañana, y cooperar empieza a tener sentido. Axelrod lo llamó *la sombra del futuro*.',
      'Pero si los dos saben cuántas rondas quedan, la última vuelve a ser una partida suelta en la que conviene traicionar. Entonces también conviene en la penúltima, y el argumento retrocede hasta la primera jugada. En el torneo de 1980 la duración estaba anunciada, doscientas jugadas, y dos de los programas traicionaban siempre en las dos últimas. En el segundo torneo Axelrod dejó de anunciarla.',
    ],
  },

  play: {
    title: 'Prueba tú',
    intro:
      'Elige rival y juega las rondas que quieras. Cuando pares verás cuánto habríais sacado cooperando los dos todo el rato.',
    opponentLabel: 'Rival',
    cooperate: 'Cooperar',
    defect: 'Traicionar',
    finish: 'Parar aquí',
    restart: 'Otra partida',
    you: 'Tú',
    round: 'Ronda',
    empty: 'Aún no has jugado.',
    historyLabel: 'Historial de jugadas',
    summary: (rounds: number, you: number, opponent: number, cooperative: number) =>
      `${rounds === 1 ? 'Una ronda' : `${rounds} rondas`}: ${you} puntos para ti y ${opponent} para tu rival. Cooperando siempre, cada uno habría sacado ${cooperative}.`,
    opponents: ['tit-for-tat', 'friedman', 'joss', 'all-d', 'random'],
  },

  observation(o: Observation): string {
    switch (o.kind) {
      case 'winner':
        return `Gana ${name(o.id)} con ${number(o.score)} puntos por duelo, y ${o.nice ? 'nunca traicionó la primera' : 'en algún duelo traicionó la primera'}.`
      case 'top8Nice': {
        const base = `De las ocho primeras, ${o.niceCount} nunca traicionan antes que su rival.`
        return o.firstNotNice
          ? `${base} La mejor clasificada que sí lo hace es ${name(o.firstNotNice.id)}, en el puesto ${o.firstNotNice.rank}.`
          : base
      }
      case 'vsPublished':
        return o.titForTatRank === 1
          ? `Con los parámetros de 1980, Tit for Tat gana, como en el torneo original. ${o.sameRankCount} de las ${o.total} estrategias repiten puesto.`
          : `Con los parámetros de 1980, Tit for Tat queda ${ordinal(o.titForTatRank)}; en el torneo original ganó. Solo ${o.sameRankCount} de las ${o.total} estrategias repiten puesto.`
    }
  },
}

export type Copy = typeof es
