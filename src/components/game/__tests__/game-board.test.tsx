import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { GameBoard } from '../game-board'

describe('GameBoard', () => {
  const mockOnChoiceSelect = vi.fn()

  beforeEach(() => {
    mockOnChoiceSelect.mockClear()
  })

  afterEach(() => {
    cleanup()
  })

  it('should render classic mode choices', () => {
    const { container } = render(
      <GameBoard gameMode="classic" onChoiceSelect={mockOnChoiceSelect} />
    )

    expect(
      container.querySelector('[aria-label="Select rock"]')
    ).toBeInTheDocument()
    expect(
      container.querySelector('[aria-label="Select paper"]')
    ).toBeInTheDocument()
    expect(
      container.querySelector('[aria-label="Select scissors"]')
    ).toBeInTheDocument()
  })

  it('should render bonus mode choices', () => {
    render(<GameBoard gameMode="bonus" onChoiceSelect={mockOnChoiceSelect} />)

    expect(screen.getAllByLabelText('Select rock').length).toBeGreaterThan(0)
    expect(screen.getAllByLabelText('Select paper').length).toBeGreaterThan(0)
    expect(screen.getAllByLabelText('Select scissors').length).toBeGreaterThan(
      0
    )
    expect(screen.getAllByLabelText('Select lizard').length).toBeGreaterThan(0)
    expect(screen.getAllByLabelText('Select spock').length).toBeGreaterThan(0)
  })

  it('should call onChoiceSelect when a choice is clicked', () => {
    const { container } = render(
      <GameBoard gameMode="classic" onChoiceSelect={mockOnChoiceSelect} />
    )

    const rockButton = container.querySelector(
      '[aria-label="Select rock"]'
    ) as HTMLElement
    expect(rockButton).toBeInTheDocument()
    fireEvent.click(rockButton)

    expect(mockOnChoiceSelect).toHaveBeenCalledWith('rock')
    expect(mockOnChoiceSelect).toHaveBeenCalledTimes(1)
  })

  it('should apply correct background for classic mode', () => {
    const { container } = render(
      <GameBoard gameMode="classic" onChoiceSelect={mockOnChoiceSelect} />
    )

    const boardDiv = container.querySelector('.bg-triangle')
    expect(boardDiv).toBeInTheDocument()
  })

  it('should apply correct background for bonus mode', () => {
    const { container } = render(
      <GameBoard gameMode="bonus" onChoiceSelect={mockOnChoiceSelect} />
    )

    const boardDiv = container.querySelector('.bg-pentagon')
    expect(boardDiv).toBeInTheDocument()
  })

  it('should handle choice selections in classic mode', () => {
    const { container } = render(
      <GameBoard gameMode="classic" onChoiceSelect={mockOnChoiceSelect} />
    )

    const rockButton = container.querySelector(
      '[aria-label="Select rock"]'
    ) as HTMLElement
    expect(rockButton).toBeInTheDocument()
    fireEvent.click(rockButton)

    expect(mockOnChoiceSelect).toHaveBeenCalledWith('rock')
    expect(mockOnChoiceSelect).toHaveBeenCalledTimes(1)
  })

  it('should handle choice selections in bonus mode', () => {
    const { container } = render(
      <GameBoard gameMode="bonus" onChoiceSelect={mockOnChoiceSelect} />
    )

    const spockButton = container.querySelector(
      '[aria-label="Select spock"]'
    ) as HTMLElement
    expect(spockButton).toBeInTheDocument()
    fireEvent.click(spockButton)

    expect(mockOnChoiceSelect).toHaveBeenCalledWith('spock')
    expect(mockOnChoiceSelect).toHaveBeenCalledTimes(1)
  })
})
