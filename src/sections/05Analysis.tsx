import { useCopy } from '../i18n/LocaleProvider'
import { Section } from './Section'

export function AnalysisSection() {
  return (
    <Section id="analysis">
      <p className="placeholder">{useCopy().page.placeholder}</p>
    </Section>
  )
}
