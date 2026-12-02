export const dilemma = {
  intro: [
    'Dos jugadores eligen a la vez, sin poder comunicarse, entre **cooperar** y **traicionar**. Cada combinación de jugadas tiene un pago para cada uno. Estos son los valores que usó Axelrod en sus dos torneos:',
  ],
  matrix: {
    caption:
      'Pagos (tú, rival). R: recompensa por cooperación mutua. T: tentación de traicionar a quien coopera. S: pago del ingenuo, que coopera con quien le traiciona. P: castigo por traición mutua.',
    you: 'Tú',
    opponent: 'Rival',
    cooperate: 'Coopera',
    defect: 'Traiciona',
    cellLabel: (you: string, opponent: string, a: number, b: number, symbol: string) =>
      `Tú ${you}, rival ${opponent}: ${a} para ti y ${b} para el rival (${symbol})`,
  },
  oneShot: [
    'Si se juega una sola vez, el análisis es breve. Haga lo que haga el otro, traicionar paga más: 5 en lugar de 3 si el otro coopera, 1 en lugar de 0 si traiciona. Traicionar es una estrategia **dominante**, y dos jugadores que razonan así terminan en la traición mutua, con 1 punto cada uno, cuando podían haber obtenido 3. Ese es el dilema: la decisión racional para cada uno lleva a un resultado peor para ambos.',
    'No vale cualquier matriz. Para que el juego sea un dilema del prisionero hace falta que **T > R > P > S**: la tentación supera a la recompensa y el castigo supera al pago del ingenuo. En la versión repetida se exige además **2R > T + S**, para que turnarse en explotar y ser explotado no rinda más que cooperar siempre.',
  ],
  iterated: [
    'El juego cambia cuando los mismos jugadores se enfrentan muchas veces. Traicionar ahora tiene un coste después si el otro responde. Axelrod lo llamó la *sombra del futuro*: cuanto más pesan las jugadas que quedan, más sentido tiene cooperar.',
    'Con un matiz. Si ambos saben exactamente cuántas jugadas quedan, en la última ya no hay futuro que proteger y traicionar vuelve a ser lo mejor. Sabiéndolo, tampoco compensa cooperar en la penúltima, y el argumento retrocede así hasta la primera jugada. Es la *inducción hacia atrás*. En el torneo de 1980 todos sabían que habría 200 jugadas, y algunos programas traicionaban en las últimas; en el segundo torneo, Axelrod hizo que la duración fuera aleatoria para evitarlo.',
  ],
  play: {
    title: 'Juega unas rondas',
    intro:
      'Elige un rival entre las estrategias del torneo y juega. No hay un número fijo de rondas: termina cuando quieras y compara el resultado con lo que habría dado cooperar siempre.',
    opponentLabel: 'Rival',
    cooperate: 'Cooperar',
    defect: 'Traicionar',
    finish: 'Terminar',
    restart: 'Empezar de nuevo',
    you: 'Tú',
    opponent: 'Rival',
    round: 'Ronda',
    rounds: (n: number) => (n === 1 ? '1 ronda' : `${n} rondas`),
    empty: 'Todavía no has jugado ninguna ronda.',
    historyCaption: 'Historial de jugadas',
    summary: (rounds: number, you: number, opponent: number, cooperative: number) =>
      `En ${rounds === 1 ? '1 ronda' : `${rounds} rondas`} has obtenido ${you} puntos y tu rival ${opponent}. Cooperando ambos siempre, cada uno habría obtenido ${cooperative}.`,
    opponents: ['tit-for-tat', 'friedman', 'joss', 'all-d', 'random'],
  },
}
