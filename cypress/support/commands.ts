/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to select DOM element by data-cy attribute.
       * @example cy.dataCy('greeting')
       */
      dataCy(value: string): Chainable<JQuery<HTMLElement>>

      /**
       * Custom command to select a game choice button
       * @example cy.selectChoice('rock')
       */
      selectChoice(choice: string): Chainable<JQuery<HTMLElement>>

      /**
       * Custom command to wait for game result
       * @example cy.waitForGameResult()
       */
      waitForGameResult(): Chainable<void>
    }
  }
}

// Custom command to select by data-cy attribute
Cypress.Commands.add('dataCy', (value: string) => {
  return cy.get(`[data-cy="${value}"]`)
})

// Custom command to select a game choice
Cypress.Commands.add('selectChoice', (choice: string) => {
  return cy.get(`[aria-label="Select ${choice}"]`).click()
})

// Custom command to wait for game result
Cypress.Commands.add('waitForGameResult', () => {
  cy.get('h2').should(($h2) => {
    const text = $h2.text()
    expect(text).to.match(/You Win|You Lose|Draw/)
  })
})
