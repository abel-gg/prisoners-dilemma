import { FIRST_TOURNAMENT_PUBLISHED } from '../data/historical'
import { isOriginalSetup } from '../engine/observations'
import { useCopy } from '../i18n/LocaleProvider'
import { useSimulation } from '../simulation/SimulationProvider'

const published = new Map(FIRST_TOURNAMENT_PUBLISHED.map((e) => [e.id, e]))

export function RankingTable() {
  const copy = useCopy()
  const ui = copy.simulation.ranking
  const { result } = useSimulation()
  const original = isOriginalSetup(result)
  const top = result.ranking[0]?.score ?? 1
  return (
    <div className="ranking">
      <table className="data-table ranking-table">
        <caption>{ui.title}</caption>
        <thead>
          <tr>
            <th scope="col" className="num">
              {ui.rank}
            </th>
            <th scope="col">{ui.strategy}</th>
            <th scope="col" className="num">
              {ui.score}
            </th>
            <th scope="col" className="num">
              {ui.publishedRank}
            </th>
            <th scope="col" className="num">
              {ui.publishedScore}
            </th>
          </tr>
        </thead>
        <tbody>
          {result.ranking.map((e) => {
            const pub = published.get(e.id)
            const nice = result.nice[result.ids.indexOf(e.id)]
            return (
              <tr key={e.id}>
                <td className="num">{e.rank}</td>
                <td>
                  <span className="rank-name">{copy.name(e.id)}</span>
                  <span className="rank-bar" aria-hidden="true">
                    <span
                      className={`rank-fill ${nice ? 'is-nice' : 'is-mean'}`}
                      style={{ width: `${(e.score / top) * 100}%` }}
                    />
                  </span>
                </td>
                <td className="num">{copy.fixed(e.score)}</td>
                <td className={`num${original ? '' : ' is-muted'}`}>{pub?.rank ?? '—'}</td>
                <td className={`num${original ? '' : ' is-muted'}`}>{pub?.score ?? '—'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {!original && <p className="table-note">{ui.notOriginal}</p>}
    </div>
  )
}
