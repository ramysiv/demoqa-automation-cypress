import { SelectMenuPage } from '../../pages/widgets/SelectMenuPage';

describe('Widgets › Select Menu', () => {
  const page = new SelectMenuPage();

  beforeEach(() => {
    page.visit();
  });

  it('selects an option from the grouped React select', () => {
    page.pickReactOption('#withOptGroup', 'Group 2, option 1');
    page.expectReactValue('#withOptGroup', 'Group 2, option 1');
  });

  it('selects a title from the "Select One" React select', () => {
    page.pickReactOption('#selectOne', 'Dr.');
    page.expectReactValue('#selectOne', 'Dr.');
  });

  it('selects a colour in the native select', () => {
    page.selectOld('Purple');
    cy.get('#oldSelectMenu').should('have.value', '4');
  });

  it('selects several colours in the React multi-select', () => {
    page.typeInMultiselect('Green').typeInMultiselect('Blue');
    page.multiselect().should('contain.text', 'Green').and('contain.text', 'Blue');
  });

  it('selects several cars in the native multi-select', () => {
    page.selectCars(['Volvo', 'Audi']);
    cy.get('#cars').invoke('val').should('deep.equal', ['volvo', 'audi']);
  });
});
