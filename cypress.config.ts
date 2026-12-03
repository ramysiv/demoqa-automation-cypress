import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://demoqa.com',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 10_000,
    pageLoadTimeout: 60_000,
    requestTimeout: 15_000,
    responseTimeout: 30_000,
    retries: { runMode: 2, openMode: 0 },
    video: false,
    screenshotOnRunFailure: true,
    // DemoQA embeds third-party ad iframes; we block them via cy.intercept instead of
    // disabling web security, so cross-origin behaviour stays realistic.
    chromeWebSecurity: true,
    env: {
      apiUrl: 'https://demoqa.com',
    },
  },
});
