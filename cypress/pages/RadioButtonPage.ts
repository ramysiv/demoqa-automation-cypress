import { BasePage } from './BasePage';

export class RadioButtonPage extends BasePage {
  protected readonly path = '/radio-button';
  protected readonly heading = 'Radio Button';

  select(option: 'yes' | 'impressive'): this {
    cy.get(`label[for="${option}Radio"]`).click();
    return this;
  }

  expectResult(text: string): this {
    cy.get('.mt-3 .text-success').should('have.text', text);
    return this;
  }

  expectNoneSelected(): this {
    cy.contains('You have selected').should('not.exist');
    return this;
  }

  expectDisabled(option: 'no'): this {
    cy.get(`#${option}Radio`).should('be.disabled');
    return this;
  }
}
