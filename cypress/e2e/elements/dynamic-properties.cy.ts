import { DynamicPropertiesPage } from '../../pages/DynamicPropertiesPage';

describe('Elements › Dynamic Properties', () => {
  const page = new DynamicPropertiesPage();

  // The page uses 5 s timers. A fake clock makes "before" and "after" deterministic
  // instead of racing the real 5 seconds (and needs no sleeps).
  beforeEach(() => {
    cy.clock();
    page.visit();
  });

  it('enables the button after 5 seconds', () => {
    page.enableAfterButton().should('be.disabled');
    cy.tick(5000);
    page.enableAfterButton().should('be.enabled');
  });

  it('changes the colour of a button after 5 seconds', () => {
    page.colorChangeButton().should('not.have.class', 'text-danger');
    cy.tick(5000);
    page.colorChangeButton().should('have.class', 'text-danger');
  });

  it('shows a hidden button after 5 seconds', () => {
    cy.get('#visibleAfter').should('not.exist');
    cy.tick(5000);
    page.visibleAfterButton().should('be.visible').and('contain.text', 'Visible After 5 Seconds');
  });

  it('renders a paragraph with a random id', () => {
    page.randomIdParagraph().should('be.visible');
  });
});
