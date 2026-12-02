import { PayoffMatrix } from '../components/PayoffMatrix'
import { PlayRound } from '../components/PlayRound'
import { Prose } from '../components/Prose'
import { dilemma } from '../content/es/dilemma'
import { Section } from './Section'

export function DilemmaSection() {
  return (
    <Section id="dilemma">
      <Prose paragraphs={dilemma.intro} />
      <PayoffMatrix />
      <Prose paragraphs={dilemma.oneShot} />
      <Prose paragraphs={dilemma.iterated} />
      <PlayRound />
    </Section>
  )
}
