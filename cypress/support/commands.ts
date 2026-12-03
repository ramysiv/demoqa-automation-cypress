import { AD_HOSTS } from './adHosts';
import { PracticeFormPage, type PracticeFormData } from '../pages/PracticeFormPage';
import { WebTablesPage, type WebTableUser } from '../pages/WebTablesPage';

declare global {
  namespace Cypress {
    interface Chainable {
      /** Abort requests to ad / tracking networks so they cannot slow down or cover the page. */
      blockAds(): Chainable<void>;
      /** Fill every field of the Practice Form and submit it. */
      fillAndSubmitPracticeForm(data: PracticeFormData): Chainable<void>;
      /** Add a record through the Web Tables modal. */
      addWebTableUser(user: WebTableUser): Chainable<void>;
      /** Resolve the body of an iframe as a chainable, waiting until it has loaded. */
      getIframeBody(selector: string): Chainable<JQuery<HTMLBodyElement>>;
    }
  }
}

Cypress.Commands.add('blockAds', () => {
  AD_HOSTS.forEach((url) => {
    cy.intercept(url, { statusCode: 204, body: '' });
  });
});

Cypress.Commands.add('fillAndSubmitPracticeForm', (data: PracticeFormData) => {
  const page = new PracticeFormPage();
  page.fillForm(data);
  page.submit();
});

Cypress.Commands.add('addWebTableUser', (user: WebTableUser) => {
  const page = new WebTablesPage();
  page.openAddModal();
  page.fillModal(user);
  page.submitModal();
});

Cypress.Commands.add('getIframeBody', (selector: string) => {
  // Wait for the frame's document to finish loading, then wrap its <body>.
  cy.get(selector).should(($frame) => {
    const doc = ($frame[0] as HTMLIFrameElement).contentDocument;
    expect(doc?.readyState, 'iframe document ready').to.eq('complete');
    expect(doc?.body?.children.length, 'iframe body rendered').to.be.greaterThan(0);
  });
  return cy
    .get(selector)
    .then(($frame) =>
      cy.wrap(($frame[0] as HTMLIFrameElement).contentDocument!.body as HTMLBodyElement),
    );
});

export {};
