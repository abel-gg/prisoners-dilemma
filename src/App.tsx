import { Toc } from './components/Toc'
import { page } from './content/es/page'
import { DilemmaSection } from './sections/01Dilemma'
import { TournamentSection } from './sections/02Tournament'
import { StrategiesSection } from './sections/03Strategies'
import { SimulationSection } from './sections/04Simulation'
import { AnalysisSection } from './sections/05Analysis'
import { EvolutionSection } from './sections/06Evolution'
import { SecondTournamentSection } from './sections/07SecondTournament'
import { SourcesSection } from './sections/08Sources'

export default function App() {
  return (
    <div className="layout">
      <Toc />
      <main className="article">
        <header className="masthead">
          <p className="kicker">{page.kicker}</p>
          <h1>{page.title}</h1>
          <p className="dek">{page.dek}</p>
        </header>
        <DilemmaSection />
        <TournamentSection />
        <StrategiesSection />
        <SimulationSection />
        <AnalysisSection />
        <EvolutionSection />
        <SecondTournamentSection />
        <SourcesSection />
        <footer className="site-footer">
          <p>{page.footer}</p>
        </footer>
      </main>
    </div>
  )
}
