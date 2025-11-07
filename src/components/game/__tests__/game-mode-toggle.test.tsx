import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { GameModeToggle } from '../game-mode-toggle'

describe('GameModeToggle', () => {
  const mockOnModeChange = vi.fn()

  beforeEach(() => {
    mockOnModeChange.mockClear()
  })

  afterEach(() => {
    cleanup()
  })

  it('should render both mode options', () => {
    const { container } = render(
      <GameModeToggle currentMode="classic" onModeChange={mockOnModeChange} />
    )

    const buttons = container.querySelectorAll('button[role="radio"]')
    const classicButton = Array.from(buttons).find((btn) =>
      btn.textContent?.includes('Classic')
    )
    const bonusButton = Array.from(buttons).find((btn) =>
      btn.textContent?.includes('Bonus')
    )
    expect(classicButton).toBeInTheDocument()
    expect(bonusButton).toBeInTheDocument()
  })

  it('should highlight current mode', () => {
    const { container, unmount } = render(
      <GameModeToggle currentMode="classic" onModeChange={mockOnModeChange} />
    )

    const buttons = container.querySelectorAll('button[role="radio"]')
    const classicButton = Array.from(buttons).find((btn) =>
      btn.textContent?.includes('Classic')
    )
    const bonusButton = Array.from(buttons).find((btn) =>
      btn.textContent?.includes('Bonus')
    )

    expect(classicButton).toHaveAttribute('aria-checked', 'true')
    expect(bonusButton).toHaveAttribute('aria-checked', 'false')
    unmount()
  })

  it('should call onModeChange when clicking a different mode', () => {
    const { container } = render(
      <GameModeToggle currentMode="classic" onModeChange={mockOnModeChange} />
    )

    const buttons = container.querySelectorAll('button[role="radio"]')
    const bonusButton = Array.from(buttons).find((btn) =>
      btn.textContent?.includes('Bonus')
    ) as HTMLElement

    expect(bonusButton).toBeInTheDocument()
    fireEvent.click(bonusButton)

    expect(mockOnModeChange).toHaveBeenCalledWith('bonus')
    expect(mockOnModeChange).toHaveBeenCalledTimes(1)
  })

  it('should handle mode switching from bonus to classic', () => {
    const { container } = render(
      <GameModeToggle currentMode="bonus" onModeChange={mockOnModeChange} />
    )

    const buttons = container.querySelectorAll('button[role="radio"]')
    const classicButton = Array.from(buttons).find((btn) =>
      btn.textContent?.includes('Classic')
    ) as HTMLElement

    expect(classicButton).toBeInTheDocument()
    fireEvent.click(classicButton)

    expect(mockOnModeChange).toHaveBeenCalledWith('classic')
    expect(mockOnModeChange).toHaveBeenCalledTimes(1)
  })

  it('should have proper accessibility attributes', () => {
    render(
      <GameModeToggle currentMode="classic" onModeChange={mockOnModeChange} />
    )

    const containers = screen.getAllByRole('radiogroup')
    expect(containers[0]).toHaveAttribute('aria-label', 'Game mode')

    const buttons = screen.getAllByRole('radio')
    expect(buttons.length).toBeGreaterThanOrEqual(2)
  })
})
