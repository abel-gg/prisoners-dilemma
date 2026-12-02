import { useEffect, useState } from 'react'
import { page, sections } from '../content/es/page'
import { SECTION_IDS } from '../sections/sections'

const anchors = SECTION_IDS.map((id) => sections[id].anchor)

/** Table of contents that highlights the section currently in view. */
export function Toc() {
  const [current, setCurrent] = useState<string>(anchors[0])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) setCurrent(visible[0].target.id)
      },
      { rootMargin: '0px 0px -70% 0px' },
    )
    for (const anchor of anchors) {
      const el = document.getElementById(anchor)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="toc" aria-label={page.tocLabel}>
      <p className="toc-title">{page.tocTitle}</p>
      <ol>
        {SECTION_IDS.map((id) => {
          const { anchor, title } = sections[id]
          return (
            <li key={id}>
              <a href={`#${anchor}`} aria-current={current === anchor ? 'true' : undefined}>
                {title}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
