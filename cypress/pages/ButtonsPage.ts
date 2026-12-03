import { BasePage } from './BasePage';

export class ButtonsPage extends BasePage {
  protected readonly path = '/buttons';
  protected readonly heading = 'Buttons';

  doubleClick(): this {
    cy.get('#doubleClickBtn').dblclick();
    return this;
  }

  rightClick(): this {
    cy.get('#rightClickBtn').rightclick();
    return this;
  }

  /** The "dynamic" button has no stable id on DemoQA, so match it by its exact text. */
  dynamicClick(): this {
    cy.contains('button', /^Click Me$/).click();
    return this;
  }

  expectMessage(
    selector: '#doubleClickMessage' | '#rightClickMessage' | '#dynamicClickMessage',
    text: string,
  ): this {
    cy.get(selector).should('have.text', text);
    return this;
  }
}
