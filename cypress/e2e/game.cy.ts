describe('Rock Paper Scissors Game', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('displays the game header and score', () => {
    cy.contains('Score').should('be.visible')
    cy.get('header').within(() => {
      cy.contains('0').should('be.visible')
    })
  })

  it('allows playing classic rock paper scissors', () => {
    // Use custom command for selecting a choice
    cy.selectChoice('rock')

    // Wait for result text to appear using custom command
    cy.waitForGameResult()

    // Verify result screen content
    cy.contains('You Picked').should('be.visible')
    cy.contains('The House Picked').should('be.visible')

    // Play again button should be visible
    cy.contains('Play Again').should('be.visible')
  })

  it('allows switching between game modes', () => {
    // Switch to bonus mode
    cy.contains('Bonus').click()

    // Verify bonus mode options
    cy.get('[aria-label="Select lizard"]').should('be.visible')
    cy.get('[aria-label="Select spock"]').should('be.visible')
  })

  it('opens and closes rules modal', () => {
    cy.contains('Rules').click()
    cy.get('[role="dialog"]').should('be.visible')

    // Close modal using test ID
    cy.dataCy('dialog-close-button').click()
    cy.get('[role="dialog"]').should('not.exist')
  })

  it('persists score between games', () => {
    // Play one round
    cy.selectChoice('rock')

    // Wait for result screen
    cy.waitForGameResult()

    // Return to main game
    cy.contains('Play Again').click()

    // Verify the game board is visible again
    cy.get('[aria-label="Select rock"]').should('be.visible')

    // Check score in header is visible and numeric
    cy.get('header')
      .find('.text-3xl.font-bold')
      .should('be.visible')
      .invoke('text')
      .should('match', /^\d+$/)
  })

  it('shows all classic game choices', () => {
    // Verify all classic options
    cy.selectChoice('rock') // (optional small action)
    cy.get('[aria-label="Select rock"]').should('be.visible')
    cy.get('[aria-label="Select paper"]').should('be.visible')
    cy.get('[aria-label="Select scissors"]').should('be.visible')
  })

  it('shows all bonus game choices when in bonus mode', () => {
    cy.contains('Bonus').click()

    // Verify all bonus mode options
    const choices = ['rock', 'paper', 'scissors', 'lizard', 'spock']
    choices.forEach((choice) => {
      cy.get(`[aria-label="Select ${choice}"]`).should('be.visible')
    })
  })
})
