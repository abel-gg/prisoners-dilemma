import { SOURCES, type Source } from './historical'

export interface PublishedFact {
  label: string
  value: string
  source: Source
  verified: boolean
}

/** Datos publicados del segundo torneo. No se simula: solo se citan. */
export const SECOND_TOURNAMENT: PublishedFact[] = [
  {
    label: 'Participantes',
    value: '62 programas, más Random (63 en total)',
    source: SOURCES.rapoport2015,
    verified: true,
  },
  {
    label: 'Duración de las partidas',
    value:
      'No fija: se decidía al azar, para que ningún programa pudiera aprovecharse de conocer la última jugada',
    source: SOURCES.rapoport2015,
    verified: true,
  },
  {
    label: 'Ganador',
    value: 'Tit for Tat, de nuevo presentada por Anatol Rapoport',
    source: SOURCES.rapoport2015,
    verified: true,
  },
  {
    label: 'Tit for Two Tats',
    value: 'Presentada por John Maynard Smith; quedó en el puesto 24',
    source: SOURCES.axelrodPython,
    verified: true,
  },
]
