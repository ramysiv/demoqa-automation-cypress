import { PracticeFormPage, type PracticeFormData } from '../../pages/PracticeFormPage';

interface PracticeFixture {
  valid: PracticeFormData;
  invalidMobiles: string[];
}

describe('Forms › Practice Form', () => {
  const page = new PracticeFormPage();
  let fixture: PracticeFixture;

  before(() => {
    cy.fixture('practiceForm').then((data: PracticeFixture) => {
      fixture = data;
    });
  });

  beforeEach(() => {
    page.visit();
  });

  it('submits a fully filled form and echoes every value back', () => {
    const d = fixture.valid;
    cy.fillAndSubmitPracticeForm(d);

    page.expectModalTitle();
    page.expectSubmitted('Student Name', `${d.firstName} ${d.lastName}`);
    page.expectSubmitted('Student Email', d.email);
    page.expectSubmitted('Gender', d.gender);
    page.expectSubmitted('Mobile', d.mobile);
    page.expectSubmitted('Date of Birth', '15 March,1995');
    page.expectSubmitted('Subjects', d.subjects.join(', '));
    page.expectSubmitted('Hobbies', d.hobbies.join(', '));
    page.expectSubmitted('Picture', 'sampleImage.png');
    page.expectSubmitted('Address', d.address);
    page.expectSubmitted('State and City', `${d.state} ${d.city}`);
  });

  it('closes the confirmation modal', () => {
    cy.fillAndSubmitPracticeForm(fixture.valid);
    page.expectModalTitle().closeModal();
  });

  it('accepts only the required fields', () => {
    const d = fixture.valid;
    cy.get('#firstName').type(d.firstName);
    cy.get('#lastName').type(d.lastName);
    cy.get('label[for="gender-radio-2"]').click();
    cy.get('#userNumber').type(d.mobile);
    page.submit();
    page.expectModalTitle();
    page.expectSubmitted('Student Name', `${d.firstName} ${d.lastName}`);
    page.expectSubmitted('Gender', 'Female');
  });

  it('does not submit an empty form and flags the required fields', () => {
    page.submit().expectNoSubmission();
    ['#firstName', '#lastName', '#userNumber'].forEach((field) => page.expectInvalid(field));
    cy.get('#gender-radio-1:invalid').should('exist');
  });

  it('rejects a malformed e-mail address', () => {
    const d = fixture.valid;
    cy.get('#firstName').type(d.firstName);
    cy.get('#lastName').type(d.lastName);
    cy.get('label[for="gender-radio-1"]').click();
    cy.get('#userNumber').type(d.mobile);
    cy.get('#userEmail').type('not-an-email');
    page.submit().expectNoSubmission().expectInvalid('#userEmail');
  });

  it('limits the mobile number to 10 digits', () => {
    cy.get('#userNumber').type('123456789012345');
    cy.get('#userNumber').should('have.value', '1234567890');
  });

  it('rejects a non-numeric mobile number', () => {
    const d = fixture.valid;
    cy.get('#firstName').type(d.firstName);
    cy.get('#lastName').type(d.lastName);
    cy.get('label[for="gender-radio-1"]').click();
    fixture.invalidMobiles.forEach((mobile) => {
      cy.get('#userNumber').clear();
      cy.get('#userNumber').type(mobile);
      page.submit().expectNoSubmission().expectInvalid('#userNumber');
    });
  });
});
