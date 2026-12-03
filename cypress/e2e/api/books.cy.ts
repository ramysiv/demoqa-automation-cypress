import { BookStoreClient } from '../../support/api/BookStoreClient';
import type { ApiError, Book, BooksResponse } from '../../support/api/types';

const BOOK_FIELDS = [
  'isbn',
  'title',
  'subTitle',
  'author',
  'publish_date',
  'publisher',
  'pages',
  'description',
  'website',
];

const expectValidBook = (book: Book) => {
  expect(book).to.have.all.keys(BOOK_FIELDS);
  expect(book.isbn).to.match(/^\d{13}$/);
  expect(book.title).to.be.a('string').and.not.be.empty;
  expect(book.author).to.be.a('string').and.not.be.empty;
  expect(book.pages).to.be.a('number').and.to.be.greaterThan(0);
  expect(Date.parse(book.publish_date), 'publish_date is a valid date').to.not.be.NaN;
  expect(book.website).to.match(/^https?:\/\//);
};

describe('API › Book Store › Books (public endpoints)', () => {
  describe('GET /BookStore/v1/Books', () => {
    it('returns 200 and a JSON list of books', () => {
      BookStoreClient.listBooks().then((res) => {
        expect(res.status).to.eq(200);
        expect(res.headers['content-type']).to.include('application/json');
        const { books } = res.body as BooksResponse;
        expect(books).to.be.an('array').that.is.not.empty;
      });
    });

    it('every book matches the documented schema', () => {
      BookStoreClient.listBooks().then((res) => {
        (res.body as BooksResponse).books.forEach(expectValidBook);
      });
    });

    it('ISBNs are unique across the catalogue', () => {
      BookStoreClient.listBooks().then((res) => {
        const isbns = (res.body as BooksResponse).books.map((b) => b.isbn);
        expect(new Set(isbns).size).to.eq(isbns.length);
      });
    });
  });

  describe('GET /BookStore/v1/Book?ISBN=', () => {
    it('returns the book that matches a valid ISBN', () => {
      BookStoreClient.listBooks().then((list) => {
        const expected = (list.body as BooksResponse).books[0];
        BookStoreClient.getBook(expected.isbn).then((res) => {
          expect(res.status).to.eq(200);
          expectValidBook(res.body as Book);
          expect(res.body).to.deep.eq(expected);
        });
      });
    });

    it('returns 400 / code 1205 for an unknown ISBN', () => {
      BookStoreClient.getBook('0000000000000').then((res) => {
        expect(res.status).to.eq(400);
        const body = res.body as ApiError;
        expect(body.code).to.eq('1205');
        expect(body.message).to.contain('not available in Books Collection');
      });
    });

    it('returns 400 for a malformed ISBN', () => {
      BookStoreClient.getBook('not-an-isbn').its('status').should('eq', 400);
    });

    it('does not return a book when the ISBN query parameter is missing', () => {
      // DemoQA answers 500 here (an unhandled error rather than a clean 400); either way it is an error.
      cy.request({ url: '/BookStore/v1/Book', failOnStatusCode: false })
        .its('status')
        .should('be.gte', 400);
    });
  });
});
