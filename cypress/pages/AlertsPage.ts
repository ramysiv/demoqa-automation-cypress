import { BasePage } from './BasePage';

export class AlertsPage extends BasePage {
  protected readonly path = '/alerts';
  protected readonly heading = 'Alerts';

  /**
   * Native dialogs are handled by Cypress automatically, so we register stubs
   * *before* the click and assert on them afterwards (no sleeps involved).
   */
  triggerSimpleAlert(): Cypress.Chainable<sinon.SinonStub> {
    const stub = cy.stub().as('alertStub');
    cy.on('window:alert', stub);
    cy.get('#alertButton').click();
    return cy.get<sinon.SinonStub>('@alertStub');
  }

  /** The timer alert fires after 5 s; the stub assertion retries until it arrives. */
  triggerTimedAlert(): Cypress.Chainable<sinon.SinonStub> {
    const stub = cy.stub().as('timerAlertStub');
    cy.on('window:alert', stub);
    cy.get('#timerAlertButton').click();
    return cy.get<sinon.SinonStub>('@timerAlertStub', { timeout: 10_000 });
  }

  triggerConfirm(accept: boolean): this {
    // Returning false from a window:confirm handler makes Cypress press "Cancel".
    cy.on('window:confirm', () => accept);
    cy.get('#confirmButton').click();
    return this;
  }

  triggerPrompt(answer: string): this {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').as('promptStub').returns(answer);
    });
    cy.get('#promtButton').click();
    return this;
  }

  expectConfirmResult(text: string): this {
    cy.get('#confirmResult').should('have.text', text);
    return this;
  }

  expectPromptResult(text: string): this {
    cy.get('#promptResult').should('have.text', text);
    return this;
  }
}
