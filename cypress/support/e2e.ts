import 'cypress-real-events';
import './commands';

// Hide the sticky ad banner / footer that can cover elements near the viewport edge.
Cypress.on('window:load', (win) => {
  const style = win.document.createElement('style');
  style.setAttribute('data-test', 'hide-ads');
  style.textContent =
    '#fixedban, footer, .adsbygoogle, iframe[id^="google_ads"], [id^="Ad.Plus"] { display: none !important; }';
  win.document.head.appendChild(style);
});

// DemoQA's own scripts throw unrelated errors (ads, analytics). Ignore only those:
// any error coming from the application code under test still fails the test.
Cypress.on('uncaught:exception', (err) => {
  const benign = [
    /ResizeObserver loop/i,
    /adsbygoogle/i,
    /googletag/i,
    /Script error/i,
    /Non-Error promise rejection/i,
    /React has blocked a javascript: URL/i, // DemoQA's link widgets use javascript: hrefs
  ];
  return !benign.some((re) => re.test(err.message));
});

beforeEach(() => {
  cy.blockAds();
});
