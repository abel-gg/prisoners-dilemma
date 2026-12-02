import { useCopy } from '../i18n/LocaleProvider'
import { Section } from './Section'

export function SourcesSection() {
  return (
    <Section id="sources">
      <p className="placeholder">{useCopy().page.placeholder}</p>
    </Section>
  )
}
