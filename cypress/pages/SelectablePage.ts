import { BasePage } from './BasePage';

export class SelectablePage extends BasePage {
  protected readonly path = '/selectable';
  protected readonly heading = 'Selectable';

  openTab(tab: 'list' | 'grid'): this {
    cy.get(`#demo-tab-${tab}`).click();
    return this;
  }

  toggleItem(container: '#verticalListContainer' | '#gridContainer', text: string): this {
    cy.contains(`${container} li`, text).click();
    return this;
  }

  expectActive(container: '#verticalListContainer' | '#gridContainer', text: string): this {
    cy.contains(`${container} li`, text).should('have.class', 'active');
    return this;
  }

  expectInactive(container: '#verticalListContainer' | '#gridContainer', text: string): this {
    cy.contains(`${container} li`, text).should('not.have.class', 'active');
    return this;
  }
}
