import { useEffect, useState } from 'react'
import { SECTIONS } from '../sections/sections'

/** Índice con la sección visible marcada. */
export function Toc() {
  const [current, setCurrent] = useState<string>(SECTIONS[0].id)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) setCurrent(visible[0].target.id)
      },
      { rootMargin: '0px 0px -70% 0px' },
    )
    for (const s of SECTIONS) {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="toc" aria-label="Índice">
      <p className="toc-title">Índice</p>
      <ol>
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={current === s.id ? 'true' : undefined}>
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
