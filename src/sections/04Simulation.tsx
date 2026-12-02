import { useState } from 'react'
import { DuelTape } from '../components/DuelTape'
import { Heatmap } from '../components/Heatmap'
import { Prose } from '../components/Prose'
import { RankingTable } from '../components/RankingTable'
import { SimulationControls } from '../components/SimulationControls'
import { useCopy } from '../i18n/LocaleProvider'
import { useSimulation } from '../simulation/SimulationProvider'
import { SOURCES } from '../data/historical'
import { Section } from './Section'

function SelectedDuel({ pair }: { pair: [string, string] }) {
  const copy = useCopy()
  const { result } = useSimulation()
  const [a, b] = pair
  const match = result.sampleMatch(a, b, 0)
  return (
    <div className="duel-view">
      <h3>{copy.simulation.duel.title(copy.name(a), copy.name(b))}</h3>
      <p className="duel-meta">
        {copy.simulation.duel.repetition} · {copy.simulation.duel.score(match.scoreA, match.scoreB)}
      </p>
      <DuelTape
        ariaLabel={copy.simulation.duel.title(copy.name(a), copy.name(b))}
        rows={[
          { label: copy.name(a), moves: match.movesA },
          { label: copy.name(b), moves: match.movesB },
        ]}
      />
      <p className="duel-hint">{copy.simulation.duel.hint}</p>
    </div>
  )
}

export function SimulationSection() {
  const copy = useCopy()
  const { result } = useSimulation()
  const [choice, setChoice] = useState<[string, string] | null>(null)
  const valid = choice && choice.every((id) => result.ids.includes(id))
  const pair: [string, string] = valid
    ? choice
    : [result.ranking[0].id, result.ranking[1]?.id ?? result.ranking[0].id]

  return (
    <Section
      id="simulation"
      sources={[SOURCES.axelrodPythonFirst, SOURCES.knight2019]}
      aside={<SimulationControls />}
      figure={
        <div className="sim-results">
          <RankingTable />
          <div className="sim-map">
            <Heatmap selected={pair} onSelect={(a, b) => setChoice([a, b])} />
            <SelectedDuel pair={pair} />
          </div>
        </div>
      }
    >
      <Prose paragraphs={copy.simulation.paragraphs} />
    </Section>
  )
}
