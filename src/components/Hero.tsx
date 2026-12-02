import { useMemo } from 'react'
import { heroDuel } from '../engine/heroDuel'
import { useCopy } from '../i18n/LocaleProvider'
import { SECTION_IDS, anchorOf } from '../sections/sections'
import { DuelTape } from './DuelTape'
import { LanguageToggle } from './LanguageToggle'
import { PayoffMatrix } from './PayoffMatrix'
import { ThemeToggle } from './ThemeToggle'

export function Hero() {
  const copy = useCopy()
  const duel = useMemo(heroDuel, [])
  return (
    <header className="hero">
      <div className="hero-matrix">
        <PayoffMatrix />
      </div>
      <div className="hero-top">
        <ThemeToggle />
        <LanguageToggle />
      </div>
      <div className="hero-text">
        <h1>{copy.page.title}</h1>
        <p className="hero-dek">{copy.page.dek}</p>
        <p className="hero-legend">{copy.matrix.legend}</p>
      </div>
      <figure className="hero-duel">
        <figcaption className="hero-duel-title">{copy.heroDuel.title}</figcaption>
        <DuelTape
          ariaLabel={`${copy.heroDuel.title}. ${copy.heroDuel.caption}`}
          rows={[
            { label: copy.name('tit-for-tat'), moves: duel.tft },
            { label: copy.name('joss'), moves: duel.joss },
          ]}
        />
        <div className="hero-duel-axis" aria-hidden="true">
          <span>{copy.heroDuel.start}</span>
          <span>{copy.heroDuel.end}</span>
        </div>
        <p className="hero-duel-caption">{copy.heroDuel.caption}</p>
      </figure>
      <nav className="hero-nav" aria-label={copy.page.navLabel}>
        {SECTION_IDS.map((id) => (
          <a key={id} href={`#${anchorOf(id)}`}>
            {copy.sections[id]}
          </a>
        ))}
      </nav>
    </header>
  )
}
