import { describe, expect, test } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PlayRound } from './PlayRound'
import { dilemma } from '../content/es/dilemma'

const ui = dilemma.play

describe('PlayRound', () => {
  test('three cooperations against Tit for Tat score 9 to 9', async () => {
    const user = userEvent.setup()
    render(<PlayRound />)
    await user.selectOptions(screen.getByLabelText(ui.opponentLabel), 'tit-for-tat')
    for (let i = 0; i < 3; i++) await user.click(screen.getByRole('button', { name: ui.cooperate }))
    const score = screen.getByTestId('play-score')
    expect(within(score).getByTestId('score-you')).toHaveTextContent('9')
    expect(within(score).getByTestId('score-opponent')).toHaveTextContent('9')
  })

  test('Tit for Tat answers a defection with a defection on the next move', async () => {
    const user = userEvent.setup()
    render(<PlayRound />)
    await user.selectOptions(screen.getByLabelText(ui.opponentLabel), 'tit-for-tat')
    await user.click(screen.getByRole('button', { name: ui.defect }))
    await user.click(screen.getByRole('button', { name: ui.cooperate }))
    const rows = screen.getAllByTestId('history-opponent-move')
    expect(rows.map((r) => r.textContent)).toEqual(['C', 'D'])
  })

  test('changing the opponent starts a new game', async () => {
    const user = userEvent.setup()
    render(<PlayRound />)
    await user.click(screen.getByRole('button', { name: ui.cooperate }))
    await user.selectOptions(screen.getByLabelText(ui.opponentLabel), 'all-d')
    expect(screen.queryAllByTestId('history-opponent-move')).toHaveLength(0)
  })
})
