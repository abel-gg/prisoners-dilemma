import { Prose } from '../components/Prose'
import { SourceNote } from '../components/SourceNote'
import { SECOND_TOURNAMENT as T } from '../data/secondTournament'
import { useCopy } from '../i18n/LocaleProvider'
import { Section } from './Section'

function Facts() {
  const copy = useCopy()
  const ui = copy.secondTournament.facts
  const rows = [
    [ui.entrants, ui.entrantsValue(T.entrants.value, T.totalPrograms.value), T.entrants],
    [ui.length, ui.lengthValue, T.randomMatchLength],
    [ui.winner, copy.name(T.winner.value), T.winner],
    [ui.titForTwoTats, ui.titForTwoTatsValue(T.titForTwoTatsRank.value), T.titForTwoTatsRank],
  ] as const
  return (
    <dl className="facts">
      {rows.map(([label, value, fact]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {value}
            <SourceNote source={fact.source} verified={fact.verified} />
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function SecondTournamentSection() {
  return (
    <Section id="secondTournament" aside={<Facts />} tone="field">
      <Prose paragraphs={useCopy().secondTournament.paragraphs} />
    </Section>
  )
}
