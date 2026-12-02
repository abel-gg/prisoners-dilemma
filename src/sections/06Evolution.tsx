import { EcologyChart } from '../components/EcologyChart'
import { Prose } from '../components/Prose'
import { useCopy } from '../i18n/LocaleProvider'
import { SOURCES } from '../data/historical'
import { Section } from './Section'

export function EvolutionSection() {
  return (
    <Section id="evolution" figure={<EcologyChart />} sources={[SOURCES.axelrod1984]}>
      <Prose paragraphs={useCopy().evolution.paragraphs} />
    </Section>
  )
}
