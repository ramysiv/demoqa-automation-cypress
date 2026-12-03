import { BasePage } from './BasePage';

export class DynamicPropertiesPage extends BasePage {
  protected readonly path = '/dynamic-properties';
  protected readonly heading = 'Dynamic Properties';

  /** The page changes these 5 s after load; 10 s timeouts absorb slow runners without sleeping. */
  enableAfterButton() {
    return cy.get('#enableAfter');
  }

  colorChangeButton() {
    return cy.get('#colorChange');
  }

  visibleAfterButton() {
    return cy.get('#visibleAfter');
  }

  randomIdParagraph() {
    return cy.contains('p', 'This text has random Id');
  }
}
