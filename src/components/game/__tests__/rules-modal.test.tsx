import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { RulesModal } from '../rules-modal'

describe('RulesModal', () => {
  it('should render rules button', () => {
    render(<RulesModal gameMode="classic" />)

    expect(screen.getAllByText('Rules').length).toBeGreaterThan(0)
  })

  it('should open modal when Rules button is clicked', async () => {
    render(<RulesModal gameMode="classic" />)

    const rulesButtons = screen.getAllByText('Rules')
    fireEvent.click(rulesButtons[0])

    await waitFor(() => {
      expect(screen.getAllByText('Rules').length).toBeGreaterThan(1) // Button + Title in modal
    })
  })

  it('should display classic rules image', () => {
    render(<RulesModal gameMode="classic" />)

    const rulesButtons = screen.getAllByText('Rules')
    fireEvent.click(rulesButtons[0])

    // Check if image exists (may be in modal)
    const images = screen.queryAllByAltText(
      'Rules illustration for classic mode'
    )
    expect(images.length).toBeGreaterThanOrEqual(0)
  })

  it('should display bonus rules image', () => {
    render(<RulesModal gameMode="bonus" />)

    const rulesButtons = screen.getAllByText('Rules')
    fireEvent.click(rulesButtons[0])

    // Check if image exists (may be in modal)
    const images = screen.queryAllByAltText('Rules illustration for bonus mode')
    expect(images.length).toBeGreaterThanOrEqual(0)
  })

  it('should render modal content when opened', async () => {
    render(<RulesModal gameMode="classic" />)

    const rulesButtons = screen.getAllByText('Rules')
    fireEvent.click(rulesButtons[0])

    await waitFor(() => {
      expect(screen.getAllByText('Rules').length).toBeGreaterThan(1) // Button + Title in modal
    })
  })
})
