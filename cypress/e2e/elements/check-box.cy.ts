import { CheckBoxPage } from '../../pages/CheckBoxPage';

describe('Elements › Check Box', () => {
  const page = new CheckBoxPage();

  beforeEach(() => {
    page.visit();
  });

  it('starts collapsed with nothing selected', () => {
    page.expectVisibleNode('Home').expectHiddenNode('Desktop').expectNoResult();
  });

  it('expands and collapses a node', () => {
    page.expand('Home').expectVisibleNode('Desktop').expectVisibleNode('Downloads');
    page.expand('Home').expectHiddenNode('Desktop');
  });

  it('selecting a leaf reports only that item', () => {
    page.expand('Home').expand('Desktop').toggle('Notes').expectResult(['notes']);
  });

  it('selecting a parent selects every descendant', () => {
    page.expand('Home').toggle('Desktop').expectResult(['desktop', 'notes', 'commands']);
  });

  it('selecting every child also reports the parent', () => {
    page.expand('Home').expand('Desktop').toggle('Notes').toggle('Commands');
    page.expectResult(['desktop', 'notes', 'commands']);
  });

  it('selecting Home selects the whole tree and unselecting clears it', () => {
    page.toggle('Home');
    cy.get('#result .text-success').should('have.length', 17);
    cy.get('#result').should('contain.text', 'wordFile').and('contain.text', 'excelFile');
    page.toggle('Home').expectNoResult();
  });
});
