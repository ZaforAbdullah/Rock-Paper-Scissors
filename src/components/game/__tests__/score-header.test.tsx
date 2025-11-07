import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ScoreHeader } from '../score-header'

describe('ScoreHeader', () => {
  it('should display the score', () => {
    render(<ScoreHeader score={42} gameMode="classic" />)

    expect(screen.getByText('Score')).toBeInTheDocument()
    expect(screen.getByText('42')).toBeInTheDocument()
  })

  it('should display different scores', () => {
    const { rerender } = render(<ScoreHeader score={0} gameMode="classic" />)
    expect(screen.getAllByText('0').length).toBeGreaterThan(0)

    rerender(<ScoreHeader score={100} gameMode="classic" />)
    expect(screen.getAllByText('100').length).toBeGreaterThan(0)

    rerender(<ScoreHeader score={999} gameMode="classic" />)
    expect(screen.getAllByText('999').length).toBeGreaterThan(0)
  })

  it('should display classic logo for classic mode', () => {
    render(<ScoreHeader score={10} gameMode="classic" />)

    const logos = screen.getAllByAltText('Rock Paper Scissors')
    expect(logos.length).toBeGreaterThan(0)
  })

  it('should display bonus logo for bonus mode', () => {
    render(<ScoreHeader score={10} gameMode="bonus" />)

    const logos = screen.getAllByAltText('Rock Paper Scissors Lizard Spock')
    expect(logos.length).toBeGreaterThan(0)
  })

  it('should have proper header structure', () => {
    const { container } = render(<ScoreHeader score={25} gameMode="classic" />)

    const header = container.querySelector('header')
    expect(header).toBeInTheDocument()
    expect(screen.getAllByText('Score').length).toBeGreaterThan(0)
  })
})
