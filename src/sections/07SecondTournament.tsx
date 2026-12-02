import { useCopy } from '../i18n/LocaleProvider'
import { Section } from './Section'

export function SecondTournamentSection() {
  return (
    <Section id="secondTournament">
      <p className="placeholder">{useCopy().page.placeholder}</p>
    </Section>
  )
}
