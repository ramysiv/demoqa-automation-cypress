import { BasePage } from './BasePage';

export type ApiLink =
  'created' | 'no-content' | 'moved' | 'bad-request' | 'unauthorized' | 'forbidden' | 'invalid-url';

export class LinksPage extends BasePage {
  protected readonly path = '/links';
  protected readonly heading = 'Links';

  simpleLink() {
    return cy.get('#simpleLink');
  }

  dynamicLink() {
    return cy.get('#dynamicLink');
  }

  clickApiLink(id: ApiLink): this {
    cy.get(`#${id}`).click();
    return this;
  }

  expectResponseText(status: number, statusText: string): this {
    cy.get('#linkResponse').should('contain.text', `${status}`).and('contain.text', statusText);
    return this;
  }
}
