import { Fragment, type ReactNode } from 'react'

/** Renders a content string with **strong** and *emphasis* markers. */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = []
  const pattern = /\*\*(.+?)\*\*|\*(.+?)\*/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    parts.push(
      match[1] !== undefined ? (
        <strong key={match.index}>{match[1]}</strong>
      ) : (
        <em key={match.index}>{match[2]}</em>
      ),
    )
    last = pattern.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts.map((p, i) => (typeof p === 'string' ? <Fragment key={i}>{p}</Fragment> : p))}</>
}

/** A run of paragraphs from the content layer. */
export function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <>
      {paragraphs.map((p, i) => (
        <p key={i}>
          <Inline text={p} />
        </p>
      ))}
    </>
  )
}
