import { AlertsPage } from '../../pages/AlertsPage';

describe('Alerts, Frame & Windows › Alerts', () => {
  const page = new AlertsPage();

  beforeEach(() => {
    page.visit();
  });

  it('shows a simple alert with the expected text', () => {
    page.triggerSimpleAlert().should('have.been.calledOnceWith', 'You clicked a button');
  });

  it('shows the timer alert after ~5 seconds (retrying assertion, no fixed sleep)', () => {
    page
      .triggerTimedAlert()
      .should('have.been.calledOnceWith', 'This alert appeared after 5 seconds');
  });

  it('confirm box: accepting reports "Ok"', () => {
    page.triggerConfirm(true).expectConfirmResult('You selected Ok');
  });

  it('confirm box: dismissing reports "Cancel"', () => {
    page.triggerConfirm(false).expectConfirmResult('You selected Cancel');
  });

  it('prompt box: shows the typed answer', () => {
    page.triggerPrompt('Ramy').expectPromptResult('You entered Ramy');
    cy.get('@promptStub').should('have.been.calledOnceWith', 'Please enter your name');
  });
});
