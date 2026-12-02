import { Toc } from './components/Toc'
import { SeccionDilema } from './sections/01Dilema'
import { SeccionTorneo } from './sections/02Torneo'
import { SeccionEstrategias } from './sections/03Estrategias'
import { SeccionSimulacion } from './sections/04Simulacion'
import { SeccionAnalisis } from './sections/05Analisis'
import { SeccionEvolucion } from './sections/06Evolucion'
import { SeccionSegundoTorneo } from './sections/07SegundoTorneo'
import { SeccionFuentes } from './sections/08Fuentes'

export default function App() {
  return (
    <div className="layout">
      <Toc />
      <main className="article">
        <header className="masthead">
          <p className="kicker">Teoría de juegos · Ensayo interactivo</p>
          <h1>El dilema del prisionero y el torneo de Axelrod</h1>
          <p className="dek">
            En 1980, Robert Axelrod invitó a especialistas de varias disciplinas a enfrentar sus
            estrategias en un dilema del prisionero repetido. Ganó la más sencilla. Esta página
            reconstruye aquel torneo, permite repetirlo y examina qué se puede concluir de él.
          </p>
        </header>
        <SeccionDilema />
        <SeccionTorneo />
        <SeccionEstrategias />
        <SeccionSimulacion />
        <SeccionAnalisis />
        <SeccionEvolucion />
        <SeccionSegundoTorneo />
        <SeccionFuentes />
        <footer className="site-footer">
          <p>
            Simulación propia. Las estrategias siguen las descripciones publicadas por Axelrod y las
            reconstrucciones de la biblioteca Axelrod-Python; las diferencias se explican en
            «Fuentes y notas».
          </p>
        </footer>
      </main>
    </div>
  )
}
