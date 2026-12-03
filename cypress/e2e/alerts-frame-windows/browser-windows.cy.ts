import { BrowserWindowsPage } from '../../pages/BrowserWindowsPage';

describe('Alerts, Frame & Windows › Browser Windows', () => {
  const page = new BrowserWindowsPage();

  beforeEach(() => {
    page.visit().stubWindowOpen();
  });

  it('"New Tab" opens the sample page in a new tab', () => {
    page.openNewTab();
    cy.get('@windowOpen').should('have.been.calledOnce');
    cy.get('@windowOpen')
      .its('firstCall.args.0')
      .should('match', /\/sample$/);
  });

  it('"New Window" opens the sample page in a new window', () => {
    page.openNewWindow();
    cy.get('@windowOpen').should('have.been.calledOnce');
    cy.get('@windowOpen')
      .its('firstCall.args.0')
      .should('match', /\/sample$/);
  });

  it('"New Window Message" opens a message window', () => {
    page.openNewWindowMessage();
    cy.get('@windowOpen').should('have.been.calledOnce');
  });

  it('the page opened by the buttons renders the sample heading', () => {
    cy.visit('/sample');
    cy.get('#sampleHeading').should('have.text', 'This is a sample page');
  });
});
