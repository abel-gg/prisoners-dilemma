import type { StrategyDef } from '../engine/types'
import { allC } from './allC'
import { allD } from './allD'
import { anonymous } from './anonymous'
import { davis } from './davis'
import { downing } from './downing'
import { feld } from './feld'
import { graaskamp } from './graaskamp'
import { grofman } from './grofman'
import { grudger } from './grudger'
import { joss } from './joss'
import { nydegger } from './nydegger'
import { random } from './random'
import { revisedDowning } from './revisedDowning'
import { shubik } from './shubik'
import { steinRapoport } from './steinRapoport'
import { tidemanChieruzzi } from './tidemanChieruzzi'
import { titForTat } from './titForTat'
import { titForTwoTats } from './titForTwoTats'
import { tullock } from './tullock'

/** The 15 entries of the first tournament, in published ranking order. */
export const FIRST_TOURNAMENT: StrategyDef[] = [
  titForTat,
  tidemanChieruzzi,
  nydegger,
  grofman,
  shubik,
  steinRapoport,
  grudger,
  davis,
  graaskamp,
  downing,
  feld,
  joss,
  tullock,
  anonymous,
  random,
]

/** Strategies that did not enter the first tournament, for comparison. */
export const EXTRAS: StrategyDef[] = [titForTwoTats, revisedDowning, allC, allD]

const BY_ID = new Map([...FIRST_TOURNAMENT, ...EXTRAS].map((s) => [s.meta.id, s]))

export function getStrategy(id: string): StrategyDef {
  const s = BY_ID.get(id)
  if (!s) throw new Error(`Unknown strategy: ${id}`)
  return s
}
