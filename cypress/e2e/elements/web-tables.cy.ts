import { WebTablesPage, type WebTableUser } from '../../pages/WebTablesPage';

describe('Elements › Web Tables', () => {
  const page = new WebTablesPage();
  let users: WebTableUser[];

  before(() => {
    cy.fixture('users').then((data: WebTableUser[]) => {
      users = data;
    });
  });

  beforeEach(() => {
    page.visit();
  });

  it('loads the three seeded records', () => {
    page.expectRowCount(3);
    page.rowContaining('Cierra').should('contain.text', 'cierra@example.com');
  });

  describe('create', () => {
    it('adds a record using the custom command', () => {
      cy.addWebTableUser(users[0]);
      page.expectModalClosed().expectRowCount(4);
      page.rowContaining(users[0].userEmail).should('contain.text', users[0].department);
    });

    it('keeps the modal open when required fields are empty', () => {
      page.openAddModal().submitModal().expectModalOpen().expectRowCount(3);
    });

    it('rejects an invalid e-mail address', () => {
      page
        .openAddModal()
        .fillModal({ ...users[1], userEmail: 'invalid.email' })
        .submitModal();
      page.expectModalOpen().expectRowCount(3);
    });

    it('rejects a non-numeric age', () => {
      page
        .openAddModal()
        .fillModal({ ...users[1], age: 'abc' })
        .submitModal();
      page.expectModalOpen().expectRowCount(3);
    });
  });

  describe('update', () => {
    it('edits an existing record', () => {
      page.edit('Cierra').fillModal({ firstName: 'Cierra-Edited', salary: '12345' }).submitModal();
      page.expectModalClosed();
      page.rowContaining('Cierra-Edited').should('contain.text', '12345');
    });
  });

  describe('delete', () => {
    it('removes a record', () => {
      page.delete('Alden').expectRowCount(2);
      cy.contains('tbody', 'Alden').should('not.exist');
    });

    it('removes the last record of the grid', () => {
      page.delete('Kierra').expectRowCount(2);
      cy.contains('tbody', 'Kierra').should('not.exist');
      page.rowContaining('Cierra').should('exist');
    });
  });

  describe('search and paginate', () => {
    it('filters rows by search term', () => {
      page.search('Kierra').expectRowCount(1);
      page.rowContaining('Kierra').should('contain.text', 'Gentry');
    });

    it('shows the empty state when nothing matches', () => {
      page.search('zzzz-no-match').expectNoData();
    });

    it('offers page sizes of 10 to 50 rows and starts on page 1 of 1', () => {
      page.expectPageIndicator('1 of 1').setPageSize(20).expectRowCount(3);
      cy.get('.pagination select option').should('have.length', 5);
    });

    it('creating records is reflected in the search results', () => {
      cy.addWebTableUser(users[1]);
      page.search(users[1].lastName).expectRowCount(1);
    });
  });
});
