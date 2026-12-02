import { useCopy } from '../i18n/LocaleProvider'
import { Section } from './Section'

export function SimulationSection() {
  return (
    <Section id="simulation">
      <p className="placeholder">{useCopy().page.placeholder}</p>
    </Section>
  )
}
