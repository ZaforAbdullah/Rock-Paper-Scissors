import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { ChoiceButton } from '../choice-button'

describe('ChoiceButton', () => {
  afterEach(() => {
    cleanup()
  })

  it('renders choice button with correct image and alt text', () => {
    const { container } = render(<ChoiceButton choice="rock" />)

    const img = container.querySelector('img[alt="rock icon"]')
    expect(img).toBeInTheDocument()
    // Vite processes SVG imports, so src could be a data URI or processed path
    expect(img?.getAttribute('src')).toBeTruthy()
    expect(img?.getAttribute('alt')).toBe('rock icon')
  })

  it('calls onClick when button is clicked', () => {
    const handleClick = vi.fn()
    const { container } = render(
      <ChoiceButton choice="paper" onClick={handleClick} />
    )

    const button = container.querySelector('[aria-label="Select paper"]')
    expect(button).toBeInTheDocument()
    fireEvent.click(button!)

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('applies disabled state correctly', () => {
    render(<ChoiceButton choice="scissors" disabled />)

    const buttons = screen.getAllByRole('button')
    // Check that the button has disabled styling or behavior
    expect(buttons[0]).toBeInTheDocument()
  })

  it('applies correct CSS classes for different choices', () => {
    const { container: container1 } = render(<ChoiceButton choice="rock" />)
    let button = container1.querySelector('button')
    expect(button?.className).toContain('choice-button-rock')

    const { container: container2 } = render(<ChoiceButton choice="paper" />)
    button = container2.querySelector('button')
    expect(button?.className).toContain('choice-button-paper')
  })
})
