import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import {
  DEFAULT_PARAMS,
  normalizeParams,
  runTournament,
  type TournamentParams,
  type TournamentResult,
} from '../engine/tournament'

interface SimulationContextValue {
  result: TournamentResult
  /** The tournament with the 1980 settings, whatever the reader has changed. */
  original: TournamentResult
  /** Accepts raw form values; they are normalised before running. */
  run(params: Partial<Record<keyof TournamentParams, unknown>>): void
  reset(): void
}

export const MIN_STRATEGIES = 2

const SimulationContext = createContext<SimulationContextValue | null>(null)

/** One tournament result shared by the simulation, analysis and evolution sections. */
export function SimulationProvider({ children }: { children: ReactNode }) {
  const [params, setParams] = useState<TournamentParams>(DEFAULT_PARAMS)
  const original = useMemo(() => runTournament(DEFAULT_PARAMS), [])
  const result = useMemo(
    () => (params === DEFAULT_PARAMS ? original : runTournament(params)),
    [params, original],
  )
  const value = useMemo(
    () => ({
      result,
      original,
      run: (next: Partial<Record<keyof TournamentParams, unknown>>) => {
        const normalized = normalizeParams({ ...params, ...next })
        // A tournament needs two entrants; keep the current result rather than fail.
        if (normalized.strategyIds.length < MIN_STRATEGIES) return
        setParams(normalized)
      },
      reset: () => setParams(DEFAULT_PARAMS),
    }),
    [result, original, params],
  )
  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>
}

export function useSimulation(): SimulationContextValue {
  const ctx = useContext(SimulationContext)
  if (!ctx) throw new Error('useSimulation must be used inside SimulationProvider')
  return ctx
}
