import { describe, expect, test } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import { LocaleProvider } from '../i18n/LocaleProvider'
import { SimulationProvider } from '../simulation/SimulationProvider'
import { es } from '../content/es'
import { duelRecord } from '../engine/duels'
import { DEFAULT_PARAMS, runTournament } from '../engine/tournament'
import { TournamentSection } from './02Tournament'
import { StrategiesSection } from './03Strategies'
import { SimulationSection } from './04Simulation'
import { AnalysisSection } from './05Analysis'
import { EvolutionSection } from './06Evolution'
import { SecondTournamentSection } from './07SecondTournament'
import { SourcesSection } from './08Sources'

function wrap(node: ReactNode) {
  return render(
    <LocaleProvider locale="es">
      <SimulationProvider>{node}</SimulationProvider>
    </LocaleProvider>,
  )
}

describe('tournament section', () => {
  test('shows the setup with its sources', () => {
    wrap(<TournamentSection />)
    const table = screen.getByRole('table', { name: es.tournament.setup.title })
    for (const [label, value] of es.tournament.setup.rows) {
      expect(within(table).getByRole('rowheader', { name: label })).toBeInTheDocument()
      expect(within(table).getByText(value)).toBeInTheDocument()
    }
    expect(screen.getAllByText(/Rapoport, Seale & Colman/).length).toBeGreaterThan(0)
  })
})

describe('strategies section', () => {
  test('lists the fifteen entries in published order, then the four extras', () => {
    wrap(<StrategiesSection />)
    const [first, extras] = screen.getAllByRole('list')
    const names = within(first)
      .getAllByRole('heading')
      .map((h) => h.textContent)
    expect(names).toHaveLength(15)
    expect(names[0]).toBe('Tit for Tat')
    expect(names[14]).toBe('Random')
    expect(within(extras).getAllByRole('heading')).toHaveLength(4)
  })

  test('reconstructed entries carry a badge and their assumptions', () => {
    wrap(<StrategiesSection />)
    const downing = screen.getByRole('heading', { name: 'Downing' }).closest('li')!
    expect(within(downing).getByText(es.strategyList.reconstructedBadge)).toBeInTheDocument()
    expect(within(downing).getByText(es.strategyList.assumptions)).toBeInTheDocument()
  })
})

describe('simulation section', () => {
  test('starts with the 1980 ranking of fifteen strategies', () => {
    wrap(<SimulationSection />)
    const table = screen.getByRole('table', { name: es.simulation.ranking.title })
    expect(within(table).getAllByRole('row')).toHaveLength(16)
  })

  // Queries are scoped to the form: the map holds 225 buttons and full-page role queries are slow.
  const controls = () => within(screen.getByRole('form', { name: es.simulation.controls.title }))

  test('cannot run with fewer than two strategies', async () => {
    const user = userEvent.setup()
    wrap(<SimulationSection />)
    const form = controls()
    const [noneFirst, noneExtras] = form.getAllByRole('button', {
      name: es.simulation.controls.none,
    })
    await user.click(noneFirst)
    await user.click(noneExtras)
    await user.click(form.getByRole('checkbox', { name: 'Tit for Tat' }))
    expect(form.getByRole('button', { name: es.simulation.controls.run })).toBeDisabled()
    expect(form.getByText(es.simulation.controls.needTwo)).toBeInTheDocument()
  })

  test('runs with the chosen strategies and settings', async () => {
    const user = userEvent.setup()
    wrap(<SimulationSection />)
    const form = controls()
    await user.click(form.getAllByRole('button', { name: es.simulation.controls.none })[0])
    await user.click(form.getByRole('checkbox', { name: 'Tit for Tat' }))
    await user.click(form.getByRole('checkbox', { name: 'Joss' }))
    const rounds = form.getByLabelText(es.simulation.controls.rounds)
    await user.clear(rounds)
    await user.type(rounds, '50')
    await user.click(form.getByRole('button', { name: es.simulation.controls.run }))
    const table = screen.getByRole('table', { name: es.simulation.ranking.title })
    expect(within(table).getAllByRole('row')).toHaveLength(3)
    expect(screen.getByText(es.simulation.ranking.notOriginal)).toBeInTheDocument()
  })

  test('clicking a cell of the map opens that match', async () => {
    const user = userEvent.setup()
    wrap(<SimulationSection />)
    await user.click(
      screen.getByTitle((t) => t.startsWith(`${es.simulation.duel.title('Joss', 'Tit for Tat')}:`)),
    )
    expect(
      screen.getByRole('heading', { name: es.simulation.duel.title('Joss', 'Tit for Tat') }),
    ).toBeInTheDocument()
  })
})

describe('analysis section', () => {
  test('reports Tit for Tat’s head-to-head record from the live result', () => {
    wrap(<AnalysisSection />)
    const { wins, ties, losses } = duelRecord(runTournament(DEFAULT_PARAMS), 'tit-for-tat')
    expect(
      screen.getByText(es.analysis.live.record('Tit for Tat', wins, ties, losses)),
    ).toBeInTheDocument()
  })

  test('adds and removes the strategies that would have won', async () => {
    const user = userEvent.setup()
    wrap(<AnalysisSection />)
    await user.click(screen.getByRole('button', { name: es.analysis.live.addExtras }))
    expect(screen.getByText('Tit for Two Tats')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: es.analysis.live.removeExtras }))
    expect(screen.queryByText('Tit for Two Tats')).toBeNull()
  })
})

describe('evolution section', () => {
  test('draws one line per strategy and marks the ones that die out', () => {
    const { container } = wrap(<EvolutionSection />)
    expect(container.querySelectorAll('path.eco-line')).toHaveLength(15)
    const extinct = new RegExp(`^${es.evolution.chart.extinct(0).replace(/0$/, '\\d+')}$`)
    expect(screen.getAllByText(extinct)).toHaveLength(7)
  })
})

describe('second tournament section', () => {
  test('shows the published facts with sources', () => {
    wrap(<SecondTournamentSection />)
    const { facts } = es.secondTournament
    expect(screen.getByText(facts.entrantsValue(62, 63))).toBeInTheDocument()
    expect(screen.getByText(facts.titForTwoTatsValue(24))).toBeInTheDocument()
  })
})

describe('sources section', () => {
  test('lists the bibliography and the measured difference from 1980', () => {
    wrap(<SourcesSection />)
    expect(screen.getByText(/^Axelrod, R\. \(1980\)\. Effective Choice/)).toBeInTheDocument()
    const note = es.sources.notes
      .reproduction(3, es.name('stein-rapoport'), 5, 15)
      .replace(/\*\*/g, '')
    expect(
      screen.getByText((_, el) => el?.tagName === 'LI' && el.textContent === note),
    ).toBeInTheDocument()
  })
})
