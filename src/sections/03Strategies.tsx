import { useCopy } from '../i18n/LocaleProvider'
import { Section } from './Section'

export function StrategiesSection() {
  return (
    <Section id="strategies">
      <p className="placeholder">{useCopy().page.placeholder}</p>
    </Section>
  )
}
