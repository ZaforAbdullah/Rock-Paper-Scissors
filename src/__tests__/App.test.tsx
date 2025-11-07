import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from '../App'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('should render the game header', () => {
    render(<App />)

    expect(screen.getAllByText('Score').length).toBeGreaterThan(0)
  })

  it('should render game board initially', () => {
    render(<App />)

    expect(screen.getAllByLabelText('Select rock').length).toBeGreaterThan(0)
    expect(screen.getAllByLabelText('Select paper').length).toBeGreaterThan(0)
    expect(screen.getAllByLabelText('Select scissors').length).toBeGreaterThan(
      0
    )
  })

  it('should render game mode toggle', () => {
    render(<App />)

    expect(screen.getAllByText('Classic').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Bonus').length).toBeGreaterThan(0)
  })

  it('should render rules button', () => {
    render(<App />)

    expect(screen.getAllByText('Rules').length).toBeGreaterThan(0)
  })

  it('should switch to result view when choice is made', async () => {
    render(<App />)

    const rockButtons = screen.getAllByLabelText('Select rock')
    fireEvent.click(rockButtons[0])

    await waitFor(
      () => {
        expect(screen.getAllByText('You Picked').length).toBeGreaterThan(0)
      },
      { timeout: 2000 }
    )
  })

  it('should return to game board after Play Again', async () => {
    render(<App />)

    // Play a round
    const rockButtons = screen.getAllByLabelText('Select rock')
    fireEvent.click(rockButtons[0])

    await waitFor(
      () => {
        expect(screen.getAllByText('Play Again').length).toBeGreaterThan(0)
      },
      { timeout: 2000 }
    )

    // Click Play Again
    const playAgainButtons = screen.getAllByText('Play Again')
    fireEvent.click(playAgainButtons[0])

    await waitFor(
      () => {
        const rockButtonsAfter = screen.getAllByLabelText('Select rock')
        expect(rockButtonsAfter.length).toBeGreaterThan(0)
      },
      { timeout: 2000 }
    )
  })

  it('should switch game modes', async () => {
    render(<App />)

    const bonusButtons = screen.getAllByText('Bonus')
    fireEvent.click(bonusButtons[0])

    await waitFor(() => {
      expect(screen.getAllByLabelText('Select lizard').length).toBeGreaterThan(
        0
      )
      expect(screen.getAllByLabelText('Select spock').length).toBeGreaterThan(0)
    })
  })

  it('should display attribution link', () => {
    render(<App />)

    const links = screen.getAllByText('Zafor Abdullah')
    expect(links.length).toBeGreaterThan(0)
    const link = links[0]
    expect(link.closest('a')).toHaveAttribute(
      'href',
      'https://github.com/ZaforAbdullah'
    )
  })
})
