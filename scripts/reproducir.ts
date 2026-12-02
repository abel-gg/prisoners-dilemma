/**
 * Ejecuta el primer torneo con los parámetros de 1980 y compara la clasificación
 * simulada con la publicada por Axelrod. Uso: npm run reproducir [-- semilla]
 */
import { FIRST_TOURNAMENT_PUBLISHED } from '../src/data/historical'
import { DEFAULT_PARAMS, runTournament } from '../src/engine/tournament'
import { getStrategy } from '../src/strategies/registry'

const seed = Number(process.argv[2] ?? DEFAULT_PARAMS.seed)
const start = performance.now()
const result = runTournament({ ...DEFAULT_PARAMS, seed })
const elapsed = performance.now() - start

const published = new Map(FIRST_TOURNAMENT_PUBLISHED.map((e) => [e.id, e]))
console.log(
  `Semilla ${seed} · ${DEFAULT_PARAMS.rounds} jugadas · ${DEFAULT_PARAMS.repetitions} repeticiones`,
)
console.log(`Tiempo: ${elapsed.toFixed(0)} ms\n`)
console.log('Sim  Pub  Estrategia                     Sim. pts  Pub. pts')
for (const e of result.ranking) {
  const p = published.get(e.id)!
  console.log(
    `${String(e.rank).padStart(3)}  ${String(p.rank).padStart(3)}  ${getStrategy(e.id).meta.name.padEnd(28)} ${e.score.toFixed(1).padStart(8)}  ${String(p.score).padStart(8)}`,
  )
}
