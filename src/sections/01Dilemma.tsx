import { PlayRound } from '../components/PlayRound'
import { Prose } from '../components/Prose'
import { useCopy } from '../i18n/LocaleProvider'
import { SOURCES } from '../data/historical'
import { Section } from './Section'

export function DilemmaSection() {
  return (
    <Section id="dilemma" aside={<PlayRound />} sources={[SOURCES.axelrod1984]}>
      <Prose paragraphs={useCopy().dilemma.paragraphs} />
    </Section>
  )
}
