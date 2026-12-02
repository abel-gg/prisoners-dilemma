const ordinalFem = (n: number) =>
  ['primera', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta', 'séptima', 'octava'][n - 1] ??
  `${n}.ª`

export const article = {
  tournament: {
    paragraphs: [
      'Robert Axelrod, politólogo de la Universidad de Michigan, quería saber qué estrategia conviene en un dilema del prisionero repetido. En lugar de resolverlo sobre el papel, invitó a especialistas en teoría de juegos de disciplinas muy distintas a enviar un programa de ordenador que lo jugara. Respondieron catorce. Los resultados se publicaron en 1980.',
      'Las reglas eran sencillas. Cada programa se enfrentaba a todos los demás, también a una copia de sí mismo y a Random, que cooperaba o traicionaba al azar. Cada duelo duraba doscientas jugadas, y todos lo sabían de antemano. En cada jugada un programa podía consultar todo lo ocurrido en ese duelo, pero nada más: ni el nombre del rival ni lo que había pasado en otros duelos.',
      'La puntuación era la media de puntos por duelo. Dos programas que cooperan siempre se llevan 600 cada uno; dos que se traicionan siempre, 200. El torneo se jugó cinco veces para suavizar el azar de los programas que lo usaban.',
      'Algunos envíos eran sofisticados: estimaban con estadística cómo respondía el rival, comprobaban si jugaba al azar o decidían con una tabla de casos. Ganó el más simple de todos, Tit for Tat, enviado por Anatol Rapoport: cooperar en la primera jugada y después repetir lo que acabara de hacer el rival. Su media fue de 504 puntos.',
    ],
    setup: {
      title: 'El torneo en cifras',
      rows: [
        ['Participantes', '14 programas y Random'],
        ['Formato', 'Todos contra todos, también contra sí mismos'],
        ['Duración', '200 jugadas por duelo, anunciadas'],
        ['Repeticiones', '5'],
        ['Pagos R · T · P · S', '3 · 5 · 1 · 0'],
        ['Cooperar siempre', '600 puntos'],
        ['Traicionar siempre', '200 puntos'],
        ['Ganador', 'Tit for Tat, 504 puntos'],
      ] as [string, string][],
    },
  },

  strategyList: {
    intro: [
      'Estos son los quince programas en el orden en que terminaron. La barra es la puntuación media que publicó Axelrod; la marca fina, los 600 puntos de dos programas que cooperan siempre.',
    ],
    reconstructed: (n: number) =>
      `Casi todos se pueden programar tal como se describieron. ${n} son reconstrucciones: las descripciones originales estaban incompletas y hubo que suponer detalles, que se explican en cada caso. Aquí se siguen las reconstrucciones de la biblioteca académica Axelrod-Python.`,
    rank: 'Puesto',
    points: (n: number) => `${n} puntos`,
    reconstructedBadge: 'Reconstruida',
    assumptions: 'Supuestos de la reconstrucción',
    extrasTitle: 'Cuatro que no participaron',
    extrasIntro:
      'Para comparar: dos estrategias que Axelrod señaló que habrían ganado y dos extremos de referencia.',
    scaleLabel: 'Cooperación mutua: 600',
  },

  simulation: {
    paragraphs: [
      'Aquí puedes volver a jugar el torneo. Con los valores de partida se reproduce el de 1980: las quince estrategias, doscientas jugadas y cinco repeticiones.',
      'El resultado no coincide con el publicado. En esta reconstrucción Tit for Tat no gana: suele quedar tercera o cuarta, por detrás de Stein y Rapoport y de Grofman. La biblioteca Axelrod-Python, con su propia implementación, obtiene lo mismo. Lo más probable es que las reconstrucciones no reproduzcan exactamente unos programas cuyo código se perdió, y que cinco repeticiones no basten para separar a las ocho primeras, que quedan a unos 30 puntos entre sí.',
      'El mapa muestra cada duelo: la fila es quien puntúa y la columna, su rival. Pulsa una casilla para ver ese duelo jugada a jugada.',
    ],
    controls: {
      title: 'Parámetros',
      rounds: 'Jugadas por duelo',
      repetitions: 'Repeticiones',
      seed: 'Semilla',
      strategies: 'Estrategias',
      first: 'Torneo de 1980',
      extras: 'Fuera del torneo',
      all: 'Todas',
      none: 'Ninguna',
      run: 'Jugar el torneo',
      reset: 'Volver a 1980',
      needTwo: 'Elige al menos dos estrategias.',
    },
    ranking: {
      title: 'Clasificación',
      rank: 'Puesto',
      strategy: 'Estrategia',
      score: 'Puntos',
      publishedRank: 'Puesto 1980',
      publishedScore: 'Puntos 1980',
      notOriginal:
        'Los parámetros no son los de 1980, así que la columna publicada solo sirve de orientación.',
    },
    heatmap: {
      title: 'Todos los duelos',
      caption:
        'Cada casilla: puntos medios por duelo de la fila contra la columna. El color depende de los puntos por jugada: azul por encima de 2,25 (450 en un duelo de 200 jugadas) y rojo por debajo de 1,5 (300).',
      cellLabel: (a: string, b: string, score: string) => `${a} contra ${b}: ${score} puntos`,
    },
    duel: {
      title: (a: string, b: string) => `${a} contra ${b}`,
      hint: 'Pulsa una casilla del mapa para ver otro duelo.',
      score: (a: number, b: number) => `${a} a ${b} puntos`,
      repetition: 'Primera repetición',
    },
  },

  analysis: {
    paragraphs: [
      'Axelrod buscó qué tenían en común las estrategias que puntuaron bien y encontró cuatro rasgos.',
      '**Amable.** Nunca es la primera en traicionar. Las ocho primeras del torneo lo eran y ninguna de las siete últimas lo era. Ese solo rasgo separaba las dos mitades de la tabla.',
      '**Responde a la provocación.** Si el rival traiciona, contesta enseguida. Quien no responde invita a que le exploten.',
      '**Indulgente.** Cuando el rival vuelve a cooperar, no le guarda rencor. Friedman era amable y respondía, pero no perdonaba nunca, y quedó séptima: una sola traición, aunque fuera un tanteo, la condenaba a traicionar el resto del duelo.',
      '**Clara.** Su comportamiento se entiende pronto, así que al rival le conviene cooperar con ella. Las estrategias que intentaban modelar al rival a menudo parecían aleatorias desde fuera y recibían traiciones a cambio.',
      'Axelrod añadió después un consejo que Dawkins recoge: no ser envidioso. Tit for Tat nunca puntúa más que su rival en un duelo; como mucho empata. Ganó el torneo sin ganar un solo enfrentamiento, porque consiguió que casi todos cooperaran con ella.',
      'Axelrod señaló además que algunas estrategias habrían ganado de haberse presentado. La más conocida es Tit for Two Tats, todavía más indulgente: solo responde tras dos traiciones seguidas. Otra es una versión de Downing que empezara cooperando. También mencionó LOOK AHEAD, basada en técnicas de búsqueda de los programas de ajedrez, pero no hay una descripción publicada que permita reconstruirla, así que aquí no aparece.',
    ],
    live: {
      title: 'En tu simulación',
      nice: 'Amable',
      notNice: 'Traiciona primero en algún duelo',
      record: (name: string, wins: number, ties: number, losses: number) =>
        `${name} supera a ${wins === 1 ? 'un rival' : `${wins} rivales`}, empata con ${ties} y queda por debajo de ${losses}.`,
      addExtras: 'Añadir Tit for Two Tats y Downing revisado',
      removeExtras: 'Quitar las estrategias añadidas',
    },
  },

  evolution: {
    paragraphs: [
      'Axelrod llevó el torneo un paso más allá. Imaginó una población en la que cada estrategia es una parte de los jugadores y, generación tras generación, las que puntúan mejor contra la población del momento ganan peso y las demás lo pierden.',
      'Lo hizo con los participantes del segundo torneo. Aquí se aplica el mismo cálculo al primero, a partir del resultado de la simulación: es una extensión de esta página, no un resultado publicado.',
      'Con los parámetros de 1980 la primera fase es rápida. Las siete estrategias que traicionan primero desaparecen en unas cincuenta generaciones, y las ocho amables sobreviven todas.',
      'Después ocurre algo más lento y menos obvio. Entre estrategias amables casi todo es cooperación, y la diferencia la marcan las dos últimas jugadas: Stein y Rapoport y Tideman y Chieruzzi traicionan en ellas por diseño y sacan unos puntos de más a cada rival. Esa ventaja mínima, repetida generación tras generación, las lleva a ocupar casi dos tercios de la población. Es una buena razón para lo que hizo Axelrod en el segundo torneo: dejar de anunciar cuándo terminaba cada duelo.',
    ],
    chart: {
      title: 'Proporción de cada estrategia en la población',
      x: 'Generación (escala logarítmica)',
      y: 'Proporción',
      extensionNote: 'Extensión propia sobre el primer torneo',
      extinct: (g: number) => `desaparece en la generación ${g}`,
      generation: (g: number) => `Generación ${g}`,
      extinctCount: (n: number) =>
        n === 1 ? 'Una ya ha desaparecido' : `${n} ya han desaparecido`,
      hint: 'Pasa el ratón o usa las flechas para recorrer las generaciones',
      final: 'Proporción final',
      generations: (n: number) => `${n} generaciones`,
    },
  },

  secondTournament: {
    paragraphs: [
      'Axelrod repitió el torneo con más participantes. Esta vez todos conocían los resultados del primero y el análisis de Axelrod, y la duración de los duelos no se anunciaba: se decidía al azar, para que nadie pudiera aprovecharse del final.',
      'Anatol Rapoport volvió a enviar Tit for Tat, y volvió a ganar. John Maynard Smith, el biólogo que formuló el concepto de estrategia evolutivamente estable, envió Tit for Two Tats, la que habría ganado el primero, y quedó en el puesto 24: varios participantes aprendieron la lección y prepararon programas que se aprovechaban de las estrategias demasiado indulgentes.',
      'Este segundo torneo no se simula aquí, porque muchos de sus programas no se publicaron con detalle. Los datos de esta sección son los publicados.',
    ],
    facts: {
      entrants: 'Participantes',
      entrantsValue: (n: number, total: number) => `${n} programas y Random (${total})`,
      length: 'Duración',
      lengthValue: 'Aleatoria, sin anunciar',
      winner: 'Ganador',
      titForTwoTats: 'Tit for Two Tats',
      titForTwoTatsValue: (rank: number) => `Puesto ${rank}`,
    },
  },

  sources: {
    bibliography: 'Bibliografía',
    notesTitle: 'Notas de método',
    notes: {
      reconstructions: (names: string) =>
        `**Reconstrucciones.** ${names} se basan en supuestos de la biblioteca Axelrod-Python; cada ficha explica cuáles.`,
      reproduction: (tftRank: number, winner: string, same: number, total: number) =>
        `**Diferencias con 1980.** Con los parámetros originales y la semilla de partida, gana ${winner} y Tit for Tat queda ${ordinalFem(tftRank)}. Solo ${same} de las ${total} estrategias repiten el puesto publicado. Las puntuaciones simuladas son también más altas que las publicadas, sobre todo en la mitad baja de la tabla. El código original del torneo no se conserva, de modo que no es posible saber cuánto se debe a las reconstrucciones y cuánto al azar.`,
      seeds:
        '**Semillas.** Todo el azar sale de un generador con semilla: con los mismos parámetros y la misma semilla, el resultado es idéntico en cualquier navegador. La semilla de cada duelo depende solo de la semilla general, de la repetición y de las dos estrategias, así que añadir o quitar participantes no cambia los demás duelos.',
      nice: '**Amable.** En la simulación, una estrategia cuenta como amable si en ningún duelo traiciona antes que su rival, sin contar las dos últimas jugadas, en las que Tideman y Chieruzzi y Stein y Rapoport traicionaban por diseño.',
      evolution:
        '**Evolución.** La dinámica se aplica al primer torneo como extensión; Axelrod la hizo con el segundo.',
      hero: '**La cinta de la portada.** Es una partida de ejemplo entre Tit for Tat y Joss, elegida porque muestra bien el eco de represalias. No sale del torneo.',
      scores:
        '**Puntuaciones publicadas.** Proceden de la tabla 2 de Rapoport, Seale y Colman (2015), que reproduce la de Axelrod (1980a). Las cinco repeticiones constan en la documentación de Axelrod-Python, que cita el artículo original.',
      lookAhead:
        '**LOOK AHEAD.** Axelrod la cita como estrategia que habría ganado, pero no hay una regla publicada que permita reconstruirla, así que no se incluye.',
    },
  },
}
