import { Prose } from '../components/Prose'
import { SourceNote } from '../components/SourceNote'
import { SOURCES } from '../data/historical'
import { useCopy } from '../i18n/LocaleProvider'
import { Section } from './Section'

function SetupTable() {
  const { setup } = useCopy().tournament
  return (
    <figure className="setup">
      <table className="setup-table">
        <caption>{setup.title}</caption>
        <tbody>
          {setup.rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>
        <SourceNote source={SOURCES.rapoport2015} />
        <SourceNote source={SOURCES.axelrodPythonFirst} />
      </figcaption>
    </figure>
  )
}

export function TournamentSection() {
  return (
    <Section
      id="tournament"
      aside={<SetupTable />}
      sources={[SOURCES.axelrod1980a, SOURCES.axelrod1984]}
    >
      <Prose paragraphs={useCopy().tournament.paragraphs} />
    </Section>
  )
}
