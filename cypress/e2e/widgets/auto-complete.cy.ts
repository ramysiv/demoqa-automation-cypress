import { AutoCompletePage } from '../../pages/widgets/AutoCompletePage';

describe('Widgets › Auto Complete', () => {
  const page = new AutoCompletePage();

  beforeEach(() => {
    page.visit();
  });

  it('suggests matching colours while typing', () => {
    cy.get('#autoCompleteMultipleInput').type('bl');
    page.suggestions().should('have.length.greaterThan', 0);
    page.suggestions().each(($option) => {
      expect($option.text().toLowerCase()).to.contain('bl');
    });
  });

  it('selects several colours in the multiple field', () => {
    page.pickMultiple('bl', 'Black').pickMultiple('gr', 'Green');
    page.expectMultipleContains('Black', 'Green');
  });

  it('selects one colour in the single field', () => {
    page.pickSingle('Pu', 'Purple').expectSingle('Purple');
  });

  it('offers no suggestions for unknown input', () => {
    cy.get('#autoCompleteSingleInput').type('zzzzz');
    page.suggestions().should('not.exist');
  });
});
