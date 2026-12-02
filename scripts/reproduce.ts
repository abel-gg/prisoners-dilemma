/**
 * Runs the first tournament with the 1980 parameters and compares the simulated
 * ranking with the one Axelrod published. Usage: npm run reproduce [-- seed]
 */
import { FIRST_TOURNAMENT_PUBLISHED } from '../src/data/historical'
import { DEFAULT_PARAMS, runTournament } from '../src/engine/tournament'

const seed = Number(process.argv[2] ?? DEFAULT_PARAMS.seed)
const start = performance.now()
const result = runTournament({ ...DEFAULT_PARAMS, seed })
const elapsed = performance.now() - start

const published = new Map(FIRST_TOURNAMENT_PUBLISHED.map((e) => [e.id, e]))
console.log(
  `Seed ${seed} · ${DEFAULT_PARAMS.rounds} moves · ${DEFAULT_PARAMS.repetitions} repetitions`,
)
console.log(`Time: ${elapsed.toFixed(0)} ms\n`)
console.log('Sim  Pub  Strategy               Sim. score  Pub. score')
for (const e of result.ranking) {
  const p = published.get(e.id)!
  console.log(
    `${String(e.rank).padStart(3)}  ${String(p.rank).padStart(3)}  ${e.id.padEnd(20)} ${e.score.toFixed(1).padStart(10)}  ${String(p.score).padStart(10)}`,
  )
}
