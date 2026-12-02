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
  /** Accepts raw form values; they are normalised before running. */
  run(params: Partial<Record<keyof TournamentParams, unknown>>): void
  reset(): void
}

const SimulationContext = createContext<SimulationContextValue | null>(null)

/** One tournament result shared by the simulation, analysis and evolution sections. */
export function SimulationProvider({ children }: { children: ReactNode }) {
  const [params, setParams] = useState<TournamentParams>(DEFAULT_PARAMS)
  const result = useMemo(() => runTournament(params), [params])
  const value = useMemo(
    () => ({
      result,
      run: (next: Partial<Record<keyof TournamentParams, unknown>>) =>
        setParams(normalizeParams({ ...params, ...next })),
      reset: () => setParams(DEFAULT_PARAMS),
    }),
    [result, params],
  )
  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>
}

export function useSimulation(): SimulationContextValue {
  const ctx = useContext(SimulationContext)
  if (!ctx) throw new Error('useSimulation must be used inside SimulationProvider')
  return ctx
}
