import { BasePage } from '../BasePage';

export class MenuPage extends BasePage {
  protected readonly path = '/menu';
  protected readonly heading = 'Menu';

  hover(text: string): this {
    cy.contains('#nav a', text).realHover();
    return this;
  }
}
