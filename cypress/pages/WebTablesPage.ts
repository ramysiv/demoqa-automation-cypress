import { BasePage } from './BasePage';

export interface WebTableUser {
  firstName: string;
  lastName: string;
  userEmail: string;
  age: string;
  salary: string;
  department: string;
}

export class WebTablesPage extends BasePage {
  protected readonly path = '/webtables';
  protected readonly heading = 'Web Tables';

  private readonly addButton = '#addNewRecordButton';
  private readonly searchBox = '#searchBox';
  private readonly modal = '.modal-content';
  private readonly submitButton = '#submit';
  private readonly rows = 'tbody tr';
  private readonly pageSizeSelect = '.pagination select';

  openAddModal(): this {
    cy.get(this.addButton).click();
    cy.get(this.modal).should('be.visible');
    return this;
  }

  fillModal(user: Partial<WebTableUser>): this {
    (Object.keys(user) as (keyof WebTableUser)[]).forEach((key) => {
      this.typeInto(`#${key}`, user[key] as string);
    });
    return this;
  }

  submitModal(): this {
    cy.get(this.submitButton).click();
    return this;
  }

  expectModalOpen(): this {
    cy.get(this.modal).should('be.visible');
    return this;
  }

  expectModalClosed(): this {
    cy.get(this.modal).should('not.exist');
    return this;
  }

  search(term: string): this {
    this.typeInto(this.searchBox, term);
    return this;
  }

  dataRows(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(this.rows);
  }

  rowContaining(text: string): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.contains(this.rows, text);
  }

  edit(text: string): this {
    this.rowContaining(text).find('[title="Edit"]').click();
    cy.get(this.modal).should('be.visible');
    return this;
  }

  delete(text: string): this {
    this.rowContaining(text).find('[title="Delete"]').click();
    return this;
  }

  setPageSize(size: 10 | 20 | 30 | 40 | 50): this {
    cy.get(this.pageSizeSelect).select(`Show ${size}`);
    return this;
  }

  expectPageIndicator(text: string): this {
    cy.get('.pagination').contains('Page').should('contain.text', text);
    return this;
  }

  expectRowCount(count: number): this {
    this.dataRows().should('have.length', count);
    return this;
  }

  expectNoData(): this {
    cy.get(this.rows).should('not.exist');
    return this;
  }
}
