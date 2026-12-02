import { PlayRound } from '../components/PlayRound'
import { Prose } from '../components/Prose'
import { useCopy } from '../i18n/LocaleProvider'
import { Section } from './Section'

export function DilemmaSection() {
  return (
    <Section id="dilemma" aside={<PlayRound />}>
      <Prose paragraphs={useCopy().dilemma.paragraphs} />
    </Section>
  )
}
