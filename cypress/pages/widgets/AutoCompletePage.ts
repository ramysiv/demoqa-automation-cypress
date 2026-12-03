import { BasePage } from '../BasePage';

export class AutoCompletePage extends BasePage {
  protected readonly path = '/auto-complete';
  protected readonly heading = 'Auto Complete';

  pickMultiple(typed: string, option: string): this {
    cy.get('#autoCompleteMultipleInput').type(typed);
    cy.contains('[id*="-option-"]', option).click();
    return this;
  }

  pickSingle(typed: string, option: string): this {
    cy.get('#autoCompleteSingleInput').type(typed);
    cy.contains('[id*="-option-"]', option).click();
    return this;
  }

  suggestions() {
    return cy.get('[id*="-option-"]');
  }

  expectMultipleContains(...values: string[]): this {
    values.forEach((v) => cy.get('#autoCompleteMultipleContainer').should('contain.text', v));
    return this;
  }

  expectSingle(value: string): this {
    cy.get('#autoCompleteSingleContainer').should('contain.text', value);
    return this;
  }
}
