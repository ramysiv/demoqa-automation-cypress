import { TextBoxPage, type TextBoxData } from '../../pages/TextBoxPage';

describe('Elements › Text Box', () => {
  const page = new TextBoxPage();
  const data: TextBoxData = {
    fullName: 'Ramy Bezerra',
    email: 'ramy.qa@example.com',
    currentAddress: 'Rua das Flores, 100 - Fortaleza',
    permanentAddress: 'Av. Beira Mar, 2000 - Fortaleza',
  };

  beforeEach(() => {
    page.visit();
  });

  it('shows the submitted data in the output box', () => {
    page.fill(data).submit().expectOutput(data);
  });

  it('rejects a malformed e-mail and does not render any output', () => {
    page
      .fill({ ...data, email: 'not-an-email' })
      .submit()
      .expectEmailInvalid()
      .expectNoOutput();
  });

  it('renders output only for the fields that were filled', () => {
    page.fill({ fullName: data.fullName }).submit();
    cy.get('#output #name').should('contain.text', data.fullName);
    cy.get('#output #email').should('not.exist');
  });
});
