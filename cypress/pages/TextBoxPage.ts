import { BasePage } from './BasePage';

export interface TextBoxData {
  fullName: string;
  email: string;
  currentAddress: string;
  permanentAddress: string;
}

export class TextBoxPage extends BasePage {
  protected readonly path = '/text-box';
  protected readonly heading = 'Text Box';

  private readonly fullName = '#userName';
  private readonly email = '#userEmail';
  private readonly currentAddress = '#currentAddress';
  private readonly permanentAddress = '#permanentAddress';
  private readonly submitButton = '#submit';
  private readonly output = '#output';

  fill(data: Partial<TextBoxData>): this {
    if (data.fullName !== undefined) this.typeInto(this.fullName, data.fullName);
    if (data.email !== undefined) this.typeInto(this.email, data.email);
    if (data.currentAddress !== undefined) this.typeInto(this.currentAddress, data.currentAddress);
    if (data.permanentAddress !== undefined)
      this.typeInto(this.permanentAddress, data.permanentAddress);
    return this;
  }

  submit(): this {
    cy.get(this.submitButton).click();
    return this;
  }

  expectOutput(data: TextBoxData): this {
    cy.get(this.output).within(() => {
      cy.get('#name').should('contain.text', data.fullName);
      cy.get('#email').should('contain.text', data.email);
      cy.get('p#currentAddress').should('contain.text', data.currentAddress);
      cy.get('p#permanentAddress').should('contain.text', data.permanentAddress);
    });
    return this;
  }

  expectEmailInvalid(): this {
    cy.get(this.email).should('have.class', 'field-error');
    return this;
  }

  expectNoOutput(): this {
    cy.get(`${this.output} #name`).should('not.exist');
    return this;
  }
}
