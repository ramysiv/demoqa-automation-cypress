import { BasePage } from '../BasePage';

export class AccordianPage extends BasePage {
  protected readonly path = '/accordian';
  protected readonly heading = 'Accordian';

  private item(title: string) {
    return cy.contains('.accordion-item', title);
  }

  toggle(title: string): this {
    cy.contains('.accordion-button', title).click();
    return this;
  }

  expectOpen(title: string): this {
    this.item(title).find('.accordion-collapse').should('have.class', 'show');
    return this;
  }

  expectClosed(title: string): this {
    this.item(title).find('.accordion-collapse').should('not.have.class', 'show');
    return this;
  }
}
