import { ButtonsPage } from '../../pages/ButtonsPage';

describe('Elements › Buttons', () => {
  const page = new ButtonsPage();

  beforeEach(() => {
    page.visit();
  });

  it('reports a double click', () => {
    page.doubleClick().expectMessage('#doubleClickMessage', 'You have done a double click');
  });

  it('reports a right click', () => {
    page.rightClick().expectMessage('#rightClickMessage', 'You have done a right click');
  });

  it('reports a dynamic click', () => {
    page.dynamicClick().expectMessage('#dynamicClickMessage', 'You have done a dynamic click');
  });

  it('does not report a double click for a single click', () => {
    cy.get('#doubleClickBtn').click();
    cy.get('#doubleClickMessage').should('not.exist');
  });
});
