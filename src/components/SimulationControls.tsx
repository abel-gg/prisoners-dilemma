import { useEffect, useState } from 'react'
import { LIMITS } from '../engine/tournament'
import { useCopy } from '../i18n/LocaleProvider'
import { useSimulation } from '../simulation/SimulationProvider'
import { EXTRAS, FIRST_TOURNAMENT } from '../strategies/registry'

const GROUPS = [
  { key: 'first', ids: FIRST_TOURNAMENT.map((s) => s.meta.id) },
  { key: 'extras', ids: EXTRAS.map((s) => s.meta.id) },
] as const

export function SimulationControls() {
  const copy = useCopy()
  const ui = copy.simulation.controls
  const { result, run, reset } = useSimulation()
  const [rounds, setRounds] = useState(String(result.params.rounds))
  const [repetitions, setRepetitions] = useState(String(result.params.repetitions))
  const [seed, setSeed] = useState(String(result.params.seed))
  const [selected, setSelected] = useState<Set<string>>(new Set(result.params.strategyIds))

  // Other sections can change the run (adding strategies); keep the form in step.
  useEffect(() => {
    setRounds(String(result.params.rounds))
    setRepetitions(String(result.params.repetitions))
    setSeed(String(result.params.seed))
    setSelected(new Set(result.params.strategyIds))
  }, [result.params])

  const toggle = (id: string) => {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelected(next)
  }
  const setGroup = (ids: readonly string[], on: boolean) => {
    const next = new Set(selected)
    ids.forEach((id) => (on ? next.add(id) : next.delete(id)))
    setSelected(next)
  }

  const enough = selected.size >= 2
  const allIds = GROUPS.flatMap((g) => g.ids)

  return (
    <form
      className="sim-controls"
      aria-labelledby="sim-controls-title"
      onSubmit={(e) => {
        e.preventDefault()
        if (!enough) return
        run({ rounds, repetitions, seed, strategyIds: allIds.filter((id) => selected.has(id)) })
      }}
    >
      <h3 id="sim-controls-title" className="sim-controls-title">
        {ui.title}
      </h3>
      <div className="sim-numbers">
        <label className="field">
          <span className="field-label">{ui.rounds}</span>
          <input
            className="control control-number"
            type="number"
            inputMode="numeric"
            min={LIMITS.rounds[0]}
            max={LIMITS.rounds[1]}
            value={rounds}
            onChange={(e) => setRounds(e.target.value)}
          />
        </label>
        <label className="field">
          <span className="field-label">{ui.repetitions}</span>
          <input
            className="control control-number"
            type="number"
            inputMode="numeric"
            min={LIMITS.repetitions[0]}
            max={LIMITS.repetitions[1]}
            value={repetitions}
            onChange={(e) => setRepetitions(e.target.value)}
          />
        </label>
        <label className="field">
          <span className="field-label">{ui.seed}</span>
          <input
            className="control control-number"
            type="number"
            inputMode="numeric"
            min={0}
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
          />
        </label>
      </div>

      {GROUPS.map((group) => (
        <fieldset key={group.key} className="sim-group">
          <legend>{ui[group.key]}</legend>
          <div className="sim-group-actions">
            <button type="button" className="text-link" onClick={() => setGroup(group.ids, true)}>
              {ui.all}
            </button>
            <button type="button" className="text-link" onClick={() => setGroup(group.ids, false)}>
              {ui.none}
            </button>
          </div>
          <div className="checks">
            {group.ids.map((id) => (
              <label key={id} className="check">
                <input type="checkbox" checked={selected.has(id)} onChange={() => toggle(id)} />
                <span>{copy.name(id)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      {!enough && <p className="sim-warning">{ui.needTwo}</p>}
      <div className="sim-actions">
        <button type="submit" className="btn" disabled={!enough}>
          {ui.run}
        </button>
        <button type="button" className="btn btn-quiet" onClick={reset}>
          {ui.reset}
        </button>
      </div>
    </form>
  )
}
