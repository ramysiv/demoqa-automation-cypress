import { BasePage } from '../BasePage';

export class ToolTipsPage extends BasePage {
  protected readonly path = '/tool-tips';
  protected readonly heading = 'Tool Tips';

  hover(selector: string): this {
    cy.get(selector).trigger('mouseover');
    return this;
  }

  hoverLink(text: string): this {
    cy.contains('#texToolTopContainer a', text).trigger('mouseover');
    return this;
  }

  expectTooltip(text: string): this {
    cy.contains('.tooltip-inner', text).should('be.visible');
    return this;
  }
}
