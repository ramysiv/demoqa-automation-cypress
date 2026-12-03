import { BasePage } from '../BasePage';

export class DatePickerPage extends BasePage {
  protected readonly path = '/date-picker';
  protected readonly heading = 'Date Picker';

  /** `mm/dd/yyyy` typed directly into the field. */
  typeDate(value: string): this {
    cy.get('#datePickerMonthYearInput').type(`{selectall}${value}{enter}`);
    return this;
  }

  /** Pick a day from the calendar popup (current month). */
  pickDay(day: number): this {
    cy.get('#datePickerMonthYearInput').click();
    cy.get('.react-datepicker').should('be.visible');
    cy.get(
      `.react-datepicker__day--0${String(day).padStart(2, '0')}:not(.react-datepicker__day--outside-month)`,
    ).click();
    return this;
  }

  typeDateTime(value: string): this {
    cy.get('#dateAndTimePickerInput').type(`{selectall}${value}{enter}`);
    return this;
  }

  expectDate(value: string): this {
    cy.get('#datePickerMonthYearInput').should('have.value', value);
    return this;
  }

  expectDateTime(value: string): this {
    cy.get('#dateAndTimePickerInput').should('have.value', value);
    return this;
  }
}
