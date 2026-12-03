import { BasePage } from './BasePage';

export class BrowserWindowsPage extends BasePage {
  protected readonly path = '/browser-windows';
  protected readonly heading = 'Browser Windows';

  /** Replace `window.open` so no real tab/window is created, and record the call. */
  stubWindowOpen(): this {
    cy.window().then((win) => {
      // "New Window Message" writes into the returned window, so hand back a minimal fake.
      const fakeWindow = {
        document: { write: () => undefined, close: () => undefined },
        focus: () => undefined,
      };
      cy.stub(win, 'open').as('windowOpen').returns(fakeWindow);
    });
    return this;
  }

  openNewTab(): this {
    cy.get('#tabButton').click();
    return this;
  }

  openNewWindow(): this {
    cy.get('#windowButton').click();
    return this;
  }

  openNewWindowMessage(): this {
    cy.get('#messageWindowButton').click();
    return this;
  }
}
