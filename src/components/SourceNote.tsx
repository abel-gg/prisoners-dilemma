import type { Source } from '../data/historical'

interface Props {
  source: Source
  verified?: boolean
  prefix?: string
}

/** Cita breve de la fuente de un dato, con aviso si no se ha podido verificar. */
export function SourceNote({ source, verified = true, prefix = 'Fuente' }: Props) {
  return (
    <cite className="source">
      {prefix}:{' '}
      {source.url ? (
        <a href={source.url} title={source.full} target="_blank" rel="noreferrer">
          {source.short}
        </a>
      ) : (
        <span title={source.full}>{source.short}</span>
      )}
      {!verified && <span className="unverified"> · dato pendiente de verificación</span>}
    </cite>
  )
}
