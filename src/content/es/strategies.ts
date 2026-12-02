export interface StrategyCopy {
  name: string
  author: string
  rule: string
  notes?: string
}

export const strategies: Record<string, StrategyCopy> = {
  'tit-for-tat': {
    name: 'Tit for Tat',
    author: 'Anatol Rapoport',
    rule: 'Coopera en la primera jugada y después repite la jugada anterior del rival.',
  },
  'tideman-chieruzzi': {
    name: 'Tideman y Chieruzzi',
    author: 'T. Nicolaus Tideman y Paula Chieruzzi',
    rule: 'Juega como Tit for Tat, pero responde a cada nueva traición con una racha de represalia una jugada más larga que la anterior. Si va ganando claramente y el rival parece dispuesto a cooperar, le ofrece un «nuevo comienzo»: coopera dos veces y olvida el historial de represalias. Traiciona en las dos últimas jugadas.',
    notes:
      'Reconstrucción interpretada por Axelrod-Python. Condiciones del nuevo comienzo: ir al menos 10 puntos por delante, que el rival acabe de cooperar, que falten al menos 10 jugadas, que hayan pasado 20 desde el anterior y que el número de traiciones del rival se aleje 3 desviaciones típicas de un reparto 50/50. Como en la biblioteca, el recuento de traiciones se reinicia en cada nuevo comienzo, pero la prueba usa el número total de jugadas.',
  },
  nydegger: {
    name: 'Nydegger',
    author: 'Rudy Nydegger',
    rule: 'En las dos primeras jugadas actúa como Tit for Tat; en la tercera traiciona si el rival abrió con traición y luego cooperación. Desde la cuarta codifica las tres últimas jugadas en un número A entre 0 y 63 y traiciona solo si A está en una lista fija de 19 valores.',
    notes:
      'Cada jugada vale 0 (ambos cooperan), 1 (traiciona solo ella), 2 (traiciona solo el rival) o 3 (ambos traicionan). A = 16 × última + 4 × penúltima + antepenúltima. Lista: 1, 6, 7, 17, 22, 23, 26, 29, 30, 31, 33, 38, 39, 45, 49, 54, 55, 58, 61.',
  },
  grofman: {
    name: 'Grofman',
    author: 'Bernard Grofman',
    rule: 'Coopera si en la jugada anterior ambos hicieron lo mismo. Si hicieron cosas distintas, coopera con probabilidad 2/7.',
  },
  shubik: {
    name: 'Shubik',
    author: 'Martin Shubik',
    rule: 'Coopera mientras el rival coopere. Si el rival traiciona cuando ella había cooperado, responde con una racha de traiciones que se alarga una jugada cada vez: una la primera vez, dos la segunda, y así sucesivamente. Después vuelve a cooperar.',
    notes:
      'Durante una racha de represalia no tiene en cuenta lo que haga el rival. Interpretación de la descripción de Shubik (1970) según la reconstrucción de Axelrod-Python.',
  },
  'stein-rapoport': {
    name: 'Stein y Rapoport',
    author: 'William Stein y Amnon Rapoport',
    rule: 'Coopera en las cuatro primeras jugadas y después juega Tit for Tat. Cada 15 jugadas aplica una prueba chi-cuadrado a las jugadas del rival: si no puede descartar que juegue al azar, traiciona hasta la siguiente comprobación. Traiciona en las dos últimas jugadas.',
    notes:
      'La descripción original menciona además una comprobación de alternancia (CD/DC) que la reconstrucción de Axelrod-Python no implementa; aquí tampoco.',
  },
  friedman: {
    name: 'Friedman',
    author: 'James W. Friedman',
    rule: 'Coopera hasta que el rival traiciona por primera vez; a partir de entonces traiciona siempre. También se la conoce como «Grudger» (rencorosa).',
  },
  davis: {
    name: 'Davis',
    author: 'Morton Davis',
    rule: 'Coopera en las 10 primeras jugadas. Después traiciona siempre si el rival ha traicionado alguna vez, incluidas esas 10 primeras; si no, coopera.',
  },
  graaskamp: {
    name: 'Graaskamp',
    author: 'James Graaskamp',
    rule: 'Juega Tit for Tat durante 50 jugadas, traiciona en la 51 para tantear al rival y vuelve a Tit for Tat hasta la 56. Después: si el rival parece aleatorio, traiciona siempre; si juega como Tit for Tat o como ella misma, sigue con Tit for Tat; en otro caso coopera, con traiciones esporádicas cada 5 a 15 jugadas.',
    notes:
      'No se conoce la parte original que identificaba al rival «por analogía». Como Axelrod-Python, se usa una prueba chi-cuadrado (α = 0,05) para detectar rivales aleatorios, y la comprobación de clon es un supuesto. Se reproduce también un efecto de la biblioteca: la traición esporádica solo se comprueba en la última rama, así que puede no volver a producirse.',
  },
  downing: {
    name: 'Downing',
    author: 'Leslie Downing',
    rule: 'Trata al rival como una caja negra: estima la probabilidad de que coopere después de que ella coopere y después de que traicione, y en cada jugada elige la opción con mayor pago esperado. Empieza traicionando dos veces.',
    notes:
      'Reconstrucción de Axelrod-Python. Las dos traiciones iniciales proceden de una presentación externa, no del artículo. La forma de iniciar las estimaciones (una cooperación «fantasma» en la jugada 2) y los denominadores son supuestos de la biblioteca. Si los dos pagos esperados empatan, invierte su última jugada.',
  },
  feld: {
    name: 'Feld',
    author: 'Scott Feld',
    rule: 'Responde siempre a una traición con otra traición. Tras una cooperación del rival coopera con una probabilidad que empieza en 1 y baja gradualmente hasta 0,5 en la jugada 200.',
    notes:
      'La descripción original no dice cómo disminuye la probabilidad; el descenso lineal es un supuesto de la reconstrucción de Axelrod-Python.',
  },
  joss: {
    name: 'Joss',
    author: 'Johann Joss',
    rule: 'Como Tit for Tat, pero tras una cooperación del rival traiciona por sorpresa el 10 % de las veces. Siempre responde a una traición con otra.',
  },
  tullock: {
    name: 'Tullock',
    author: 'Gordon Tullock',
    rule: 'Coopera en las 11 primeras jugadas. Después coopera al azar con una frecuencia 10 puntos inferior a la del rival en sus 10 últimas jugadas.',
    notes:
      'Interpretación de Axelrod-Python: probabilidad de cooperar = máx(0, proporción de cooperaciones del rival en sus 10 últimas jugadas − 0,10).',
  },
  anonymous: {
    name: 'Anónimo',
    author: 'Estudiante de posgrado (nombre no publicado)',
    rule: 'En cada jugada coopera con una probabilidad elegida al azar entre el 30 % y el 70 %.',
    notes:
      'La descripción original está incompleta. Como Axelrod-Python, se usa solo su última parte: la probabilidad de cooperar se sortea en cada jugada entre 0,3 y 0,7.',
  },
  random: {
    name: 'Random',
    author: 'Añadida por Axelrod',
    rule: 'Coopera o traiciona al azar, con probabilidad 1/2 cada opción. Axelrod la incluyó como referencia.',
  },
  'tit-for-two-tats': {
    name: 'Tit for Two Tats',
    author: 'John Maynard Smith (segundo torneo)',
    rule: 'Coopera salvo que el rival haya traicionado en las dos jugadas anteriores. Es más indulgente que Tit for Tat.',
    notes:
      'No participó en el primer torneo. Axelrod señaló que habría ganado de haberse presentado. John Maynard Smith la envió al segundo torneo, donde quedó en el puesto 24.',
  },
  'revised-downing': {
    name: 'Downing revisado',
    author: 'Leslie Downing (segundo torneo)',
    rule: 'La misma idea que Downing (estimar cómo responde el rival a la cooperación y a la traición), pero empieza cooperando y decide con umbrales fijos a partir de dos estimaciones: cuánto coopera el rival después de una cooperación suya y cuánto después de una traición.',
    notes:
      'No participó en el primer torneo. Axelrod señaló que una versión revisada de Downing que empezara cooperando habría ganado. Esta es la versión que Downing envió al segundo torneo, reconstruida por Axelrod-Python a partir del código Fortran original.',
  },
  'all-c': {
    name: 'Siempre coopera (ALL-C)',
    author: 'Referencia',
    rule: 'Coopera en todas las jugadas, haga lo que haga el rival.',
  },
  'all-d': {
    name: 'Siempre traiciona (ALL-D)',
    author: 'Referencia',
    rule: 'Traiciona en todas las jugadas, haga lo que haga el rival.',
  },
}
