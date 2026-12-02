import { Hero } from './components/Hero'
import { useCopy } from './i18n/LocaleProvider'
import { DilemmaSection } from './sections/01Dilemma'
import { TournamentSection } from './sections/02Tournament'
import { StrategiesSection } from './sections/03Strategies'
import { SimulationSection } from './sections/04Simulation'
import { AnalysisSection } from './sections/05Analysis'
import { EvolutionSection } from './sections/06Evolution'
import { SecondTournamentSection } from './sections/07SecondTournament'
import { SourcesSection } from './sections/08Sources'

export default function App() {
  const copy = useCopy()
  return (
    <>
      <Hero />
      <main>
        <DilemmaSection />
        <TournamentSection />
        <StrategiesSection />
        <SimulationSection />
        <AnalysisSection />
        <EvolutionSection />
        <SecondTournamentSection />
        <SourcesSection />
      </main>
      <footer className="site-footer">
        <p>{copy.page.footer}</p>
      </footer>
    </>
  )
}
