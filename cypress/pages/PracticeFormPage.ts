import { BasePage } from './BasePage';

export interface PracticeFormData {
  firstName: string;
  lastName: string;
  email: string;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  dateOfBirth: string;
  subjects: string[];
  hobbies: string[];
  picture: string;
  address: string;
  state: string;
  city: string;
}

const GENDER_INDEX = { Male: 1, Female: 2, Other: 3 } as const;
const HOBBY_INDEX: Record<string, number> = { Sports: 1, Reading: 2, Music: 3 };

export class PracticeFormPage extends BasePage {
  protected readonly path = '/automation-practice-form';
  protected readonly heading = 'Practice Form';

  private readonly form = '#userForm';

  fillForm(data: PracticeFormData): this {
    this.typeInto('#firstName', data.firstName);
    this.typeInto('#lastName', data.lastName);
    this.typeInto('#userEmail', data.email);
    cy.get(`label[for="gender-radio-${GENDER_INDEX[data.gender]}"]`).click();
    this.typeInto('#userNumber', data.mobile);
    this.setDateOfBirth(data.dateOfBirth);
    data.subjects.forEach((subject) => {
      cy.get('#subjectsInput').type(subject);
      cy.contains('.subjects-auto-complete__option', subject).click();
    });
    data.hobbies.forEach((hobby) => {
      cy.get(`label[for="hobbies-checkbox-${HOBBY_INDEX[hobby]}"]`).click();
    });
    cy.get('#uploadPicture').selectFile(data.picture);
    this.typeInto('#currentAddress', data.address);
    cy.get('#state').click();
    cy.contains('[id^="react-select"][id*="-option-"]', data.state).click();
    cy.get('#city').click();
    cy.contains('[id^="react-select"][id*="-option-"]', data.city).click();
    return this;
  }

  setDateOfBirth(value: string): this {
    cy.get('#dateOfBirthInput').click();
    cy.get('#dateOfBirthInput').type('{selectall}' + value + '{enter}');
    return this;
  }

  submit(): this {
    cy.get('#submit').click();
    return this;
  }

  /** Assert a row of the submission summary modal. */
  expectSubmitted(label: string, value: string | RegExp): this {
    cy.get('.modal-content').should('be.visible');
    cy.contains('.modal-content tbody tr', label)
      .find('td')
      .last()
      .invoke('text')
      .should('match', typeof value === 'string' ? new RegExp(`^${escapeRegExp(value)}$`) : value);
    return this;
  }

  expectModalTitle(): this {
    cy.get('#example-modal-sizes-title-lg').should('have.text', 'Thanks for submitting the form');
    return this;
  }

  closeModal(): this {
    // The modal's own "Close" button throws inside DemoQA (React findDOMNode removal),
    // so close it the way keyboard users do.
    cy.get('body').type('{esc}');
    cy.get('.modal-content').should('not.exist');
    return this;
  }

  expectNoSubmission(): this {
    // Positive signal first: the form ran its validation. Only then is "no modal" meaningful.
    cy.get(this.form).should('have.class', 'was-validated');
    cy.get('.modal-content').should('not.exist');
    return this;
  }

  /** Bootstrap's validation marks the invalid inputs with a red border (`:invalid`). */
  expectInvalid(selector: string): this {
    cy.get(`${this.form} ${selector}:invalid`).should('exist');
    return this;
  }
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
