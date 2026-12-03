import { MenuPage } from '../../pages/widgets/MenuPage';

describe('Widgets › Menu', () => {
  const page = new MenuPage();

  beforeEach(() => {
    page.visit();
  });

  it('lists the three main items', () => {
    cy.get('#nav > li').should('have.length', 3);
  });

  it('reveals the sub menu on hover', () => {
    page.hover('Main Item 2');
    cy.contains('#nav a', 'SUB SUB LIST').should('be.visible');
  });

  it('reveals the nested sub menu on hover', () => {
    page.hover('Main Item 2');
    page.hover('SUB SUB LIST');
    cy.contains('#nav a', 'Sub Sub Item 1').should('be.visible');
    cy.contains('#nav a', 'Sub Sub Item 2').should('be.visible');
  });
});
