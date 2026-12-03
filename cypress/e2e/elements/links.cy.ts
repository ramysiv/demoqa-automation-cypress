import { LinksPage, type ApiLink } from '../../pages/LinksPage';

describe('Elements › Links', () => {
  const page = new LinksPage();

  beforeEach(() => {
    page.visit();
  });

  it('simple and dynamic links open in a new tab pointing to the home page', () => {
    [page.simpleLink(), page.dynamicLink()].forEach((link) => {
      link.should('have.attr', 'target', '_blank').and('have.attr', 'href', 'https://demoqa.com');
    });
  });

  const apiLinks: { id: ApiLink; status: number; text: string }[] = [
    { id: 'created', status: 201, text: 'Created' },
    { id: 'no-content', status: 204, text: 'No Content' },
    { id: 'moved', status: 301, text: 'Moved Permanently' },
    { id: 'bad-request', status: 400, text: 'Bad Request' },
    { id: 'unauthorized', status: 401, text: 'Unauthorized' },
    { id: 'forbidden', status: 403, text: 'Forbidden' },
    { id: 'invalid-url', status: 404, text: 'Not Found' },
  ];

  apiLinks.forEach(({ id, status, text }) => {
    it(`"${id}" link triggers a ${status} response`, () => {
      cy.intercept('GET', `**/${id}`).as('apiCall');
      page.clickApiLink(id);
      cy.wait('@apiCall').its('response.statusCode').should('eq', status);
      page.expectResponseText(status, text);
    });
  });
});
