import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4173/#',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    video: false,
    screenshotOnRunFailure: true,
    viewportWidth: 1280,
    viewportHeight: 800,
    retries: {
      runMode: 2,
      openMode: 0,
    },
  },

  reporter: 'junit',
  reporterOptions: {
    mochaFile: 'results/cypress-[hash].xml', // each run gets unique file
    toConsole: false, // don't spam XML in console
  },
})
