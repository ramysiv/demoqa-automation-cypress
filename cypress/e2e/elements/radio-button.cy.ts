import { RadioButtonPage } from '../../pages/RadioButtonPage';

describe('Elements › Radio Button', () => {
  const page = new RadioButtonPage();

  beforeEach(() => {
    page.visit();
  });

  it('has no selection by default', () => {
    page.expectNoneSelected();
  });

  it('selects "Yes" and reports it', () => {
    page.select('yes').expectResult('Yes');
  });

  it('selects "Impressive" and reports it', () => {
    page.select('impressive').expectResult('Impressive');
  });

  it('switching options replaces the previous selection', () => {
    page.select('yes').select('impressive').expectResult('Impressive');
    cy.get('#yesRadio').should('not.be.checked');
  });

  it('keeps the "No" option disabled', () => {
    page.expectDisabled('no');
  });
});
