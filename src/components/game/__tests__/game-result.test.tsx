import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { GameResultComponent } from '../game-result'
import type { GameResult } from '@/types/game'

describe('GameResultComponent', () => {
  const mockOnPlayAgain = vi.fn()

  const defaultProps = {
    playerChoice: 'rock' as const,
    computerChoice: 'paper' as const,
    result: 'lose' as GameResult,
    onPlayAgain: mockOnPlayAgain,
  }

  beforeEach(() => {
    mockOnPlayAgain.mockClear()
  })

  it('should render player and computer choices', () => {
    render(<GameResultComponent {...defaultProps} />)

    expect(screen.getByText('You Picked')).toBeInTheDocument()
    expect(screen.getByText('The House Picked')).toBeInTheDocument()
  })

  it('should display win result correctly', () => {
    render(
      <GameResultComponent
        {...defaultProps}
        result="win"
        computerChoice="scissors"
      />
    )

    expect(screen.getAllByText('You Win').length).toBeGreaterThan(0)
    const resultTexts = screen.getAllByText('You Win')
    expect(resultTexts[0]).toHaveClass('text-green-400')
  })

  it('should display lose result correctly', () => {
    render(<GameResultComponent {...defaultProps} result="lose" />)

    expect(screen.getAllByText('You Lose').length).toBeGreaterThan(0)
    const resultTexts = screen.getAllByText('You Lose')
    expect(resultTexts[0]).toHaveClass('text-red-400')
  })

  it('should display draw result correctly', () => {
    render(
      <GameResultComponent
        {...defaultProps}
        result="draw"
        computerChoice="rock"
      />
    )

    expect(screen.getAllByText('Draw').length).toBeGreaterThan(0)
    const resultTexts = screen.getAllByText('Draw')
    expect(resultTexts[0]).toHaveClass('text-yellow-400')
  })

  it('should call onPlayAgain when Play Again button is clicked', () => {
    render(<GameResultComponent {...defaultProps} />)

    const playAgainButtons = screen.getAllByText('Play Again')
    fireEvent.click(playAgainButtons[0])

    expect(mockOnPlayAgain).toHaveBeenCalledTimes(1)
  })

  it('should render choice buttons for both player and computer', () => {
    render(
      <GameResultComponent
        {...defaultProps}
        playerChoice="paper"
        computerChoice="scissors"
      />
    )

    const buttons = screen.getAllByRole('button')
    // Should have 2 choice buttons (disabled) + Play Again button
    expect(buttons.length).toBeGreaterThanOrEqual(2)
  })

  it('should display all possible choices correctly', () => {
    const choices: Array<'rock' | 'paper' | 'scissors' | 'lizard' | 'spock'> = [
      'rock',
      'paper',
      'scissors',
      'lizard',
      'spock',
    ]

    choices.forEach((playerChoice) => {
      choices.forEach((computerChoice) => {
        const { unmount } = render(
          <GameResultComponent
            {...defaultProps}
            playerChoice={playerChoice}
            computerChoice={computerChoice}
          />
        )
        expect(
          screen.getAllByText(/You Picked|The House Picked/).length
        ).toBeGreaterThan(0)
        unmount()
      })
    })
  })
})
