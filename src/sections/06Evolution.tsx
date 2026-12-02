import { EcologyChart } from '../components/EcologyChart'
import { Prose } from '../components/Prose'
import { useCopy } from '../i18n/LocaleProvider'
import { Section } from './Section'

export function EvolutionSection() {
  return (
    <Section id="evolution" figure={<EcologyChart />}>
      <Prose paragraphs={useCopy().evolution.paragraphs} />
    </Section>
  )
}
