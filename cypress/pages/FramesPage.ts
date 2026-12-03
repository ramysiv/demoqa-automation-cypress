import { BasePage } from './BasePage';

export class FramesPage extends BasePage {
  protected readonly path = '/frames';
  protected readonly heading = 'Frames';

  frameHeading(frameSelector: '#frame1' | '#frame2') {
    return cy.getIframeBody(frameSelector).find('#sampleHeading');
  }

  frameWidth(frameSelector: '#frame1' | '#frame2') {
    return cy.get(frameSelector).invoke('attr', 'width');
  }
}

export class NestedFramesPage extends BasePage {
  protected readonly path = '/nestedframes';
  protected readonly heading = 'Nested Frames';

  parentBody() {
    return cy.getIframeBody('#frame1');
  }

  childBody() {
    return this.parentBody()
      .find('iframe')
      .then(($child) => {
        const child = $child[0] as HTMLIFrameElement;
        return cy.wrap(child.contentDocument!.body).should(($b) => {
          expect(Cypress.$($b).text().trim(), 'child frame text').to.not.be.empty;
        });
      });
  }
}

export class ModalDialogsPage extends BasePage {
  protected readonly path = '/modal-dialogs';
  protected readonly heading = 'Modal Dialogs';

  openSmall(): this {
    cy.get('#showSmallModal').click();
    return this;
  }

  openLarge(): this {
    cy.get('#showLargeModal').click();
    return this;
  }

  modal() {
    return cy.get('.modal-content').should('be.visible');
  }

  closeSmall(): this {
    cy.get('#closeSmallModal').click();
    cy.get('.modal-content').should('not.exist');
    return this;
  }

  closeLarge(): this {
    cy.get('#closeLargeModal').click();
    cy.get('.modal-content').should('not.exist');
    return this;
  }
}
