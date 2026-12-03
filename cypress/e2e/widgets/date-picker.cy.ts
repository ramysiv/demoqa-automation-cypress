import { DatePickerPage } from '../../pages/widgets/DatePickerPage';

describe('Widgets › Date Picker', () => {
  const page = new DatePickerPage();

  beforeEach(() => {
    page.visit();
  });

  it('pre-fills today in the date field (mm/dd/yyyy)', () => {
    cy.get('#datePickerMonthYearInput')
      .invoke('val')
      .should('match', /^\d{2}\/\d{2}\/\d{4}$/);
  });

  it('accepts a typed date', () => {
    page.typeDate('01/15/2025').expectDate('01/15/2025');
  });

  it('picks a day from the calendar popup', () => {
    page.pickDay(15);
    cy.get('#datePickerMonthYearInput')
      .invoke('val')
      .should('match', /^\d{2}\/15\/\d{4}$/);
  });

  it('accepts a typed date and time', () => {
    page.typeDateTime('January 15, 2025 10:30 AM').expectDateTime('January 15, 2025 10:30 AM');
  });
});
