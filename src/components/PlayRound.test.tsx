import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PlayRound } from './PlayRound'
import { LocaleProvider } from '../i18n/LocaleProvider'
import { es } from '../content/es'

const ui = es.play

function setup() {
  const user = userEvent.setup()
  render(
    <LocaleProvider initial="es">
      <PlayRound />
    </LocaleProvider>,
  )
  return user
}

const opponentMoves = () =>
  screen.queryAllByTestId('opponent-move').map((el) => el.getAttribute('data-move'))

describe('PlayRound', () => {
  test('three cooperations against Tit for Tat score 9 to 9', async () => {
    const user = setup()
    await user.selectOptions(screen.getByLabelText(ui.opponentLabel), 'tit-for-tat')
    for (let i = 0; i < 3; i++) await user.click(screen.getByRole('button', { name: ui.cooperate }))
    expect(screen.getByTestId('score-you')).toHaveTextContent('9')
    expect(screen.getByTestId('score-opponent')).toHaveTextContent('9')
  })

  test('Tit for Tat answers a defection with a defection on the next move', async () => {
    const user = setup()
    await user.selectOptions(screen.getByLabelText(ui.opponentLabel), 'tit-for-tat')
    await user.click(screen.getByRole('button', { name: ui.defect }))
    await user.click(screen.getByRole('button', { name: ui.cooperate }))
    expect(opponentMoves()).toEqual(['C', 'D'])
  })

  test('changing the opponent starts a new game', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: ui.cooperate }))
    await user.selectOptions(screen.getByLabelText(ui.opponentLabel), 'all-d')
    expect(opponentMoves()).toEqual([])
  })

  test('stopping shows the comparison with mutual cooperation', async () => {
    const user = setup()
    await user.selectOptions(screen.getByLabelText(ui.opponentLabel), 'all-d')
    await user.click(screen.getByRole('button', { name: ui.cooperate }))
    await user.click(screen.getByRole('button', { name: ui.finish }))
    expect(screen.getByRole('status')).toHaveTextContent(ui.summary(1, 0, 5, 3))
  })
})
