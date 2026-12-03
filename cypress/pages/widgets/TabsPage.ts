import { BasePage } from '../BasePage';

export class TabsPage extends BasePage {
  protected readonly path = '/tabs';
  protected readonly heading = 'Tabs';

  open(tab: 'what' | 'origin' | 'use'): this {
    cy.get(`#demo-tab-${tab}`).click();
    return this;
  }

  expectActive(tab: 'what' | 'origin' | 'use'): this {
    cy.get(`#demo-tab-${tab}`).should('have.class', 'active');
    cy.get(`#demo-tabpane-${tab}`).should('be.visible').and('have.class', 'active');
    return this;
  }

  expectInactive(tab: 'what' | 'origin' | 'use'): this {
    cy.get(`#demo-tabpane-${tab}`).should('not.have.class', 'active');
    return this;
  }

  expectDisabled(tab: 'more'): this {
    cy.get(`#demo-tab-${tab}`).should('have.class', 'disabled');
    return this;
  }
}
