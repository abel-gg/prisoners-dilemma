import { useCopy } from '../i18n/LocaleProvider'
import { Section } from './Section'

export function TournamentSection() {
  return (
    <Section id="tournament">
      <p className="placeholder">{useCopy().page.placeholder}</p>
    </Section>
  )
}
