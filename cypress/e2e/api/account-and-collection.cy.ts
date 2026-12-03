import { BookStoreClient } from '../../support/api/BookStoreClient';
import type {
  AddBooksResponse,
  ApiError,
  BooksResponse,
  CreatedUser,
  Credentials,
  TokenResponse,
  UserDetails,
} from '../../support/api/types';

/**
 * End-to-end API lifecycle against the public DemoQA service:
 * create user → authenticate → add/remove books → delete user.
 * Each spec creates its *own* uniquely named user and removes it afterwards.
 */
describe('API › Book Store › Account & user collection', () => {
  let credentials: Credentials;
  let userId: string;
  let token: string;
  let tokenBody: TokenResponse;
  let isbn: string;

  before(() => {
    BookStoreClient.listBooks().then((res) => {
      isbn = (res.body as BooksResponse).books[0].isbn;
    });
  });

  beforeEach(() => {
    credentials = BookStoreClient.uniqueCredentials();
    BookStoreClient.createUser(credentials).then((res) => {
      expect(res.status, 'user created').to.eq(201);
      userId = (res.body as CreatedUser).userID;
    });
    BookStoreClient.generateToken(credentials).then((res) => {
      expect(res.status).to.eq(200);
      // DemoQA keeps one valid token per user: issuing another invalidates this one.
      tokenBody = res.body as TokenResponse;
      token = tokenBody.token as string;
    });
  });

  afterEach(() => {
    BookStoreClient.deleteUser(userId, token).its('status').should('eq', 204);
  });

  it('creates a user with an empty collection (201)', () => {
    BookStoreClient.getUser(userId, token).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property('userId', userId);
      expect(res.body).to.have.property('username', credentials.userName);
      expect((res.body as UserDetails).books).to.be.an('array').that.is.empty;
    });
  });

  it('issues a JWT with Success status for valid credentials', () => {
    const body = tokenBody;
    expect(body.status).to.eq('Success');
    expect(body.token).to.match(/^[\w-]+\.[\w-]+\.[\w-]+$/);
    expect(Date.parse(body.expires!)).to.be.greaterThan(Date.now());
  });

  it('reports the user as authorized', () => {
    BookStoreClient.isAuthorized(credentials).its('body').should('eq', true);
  });

  it('adds a book to the collection (201) and lists it on the user', () => {
    BookStoreClient.addBooks(userId, [isbn], token).then((res) => {
      expect(res.status).to.eq(201);
      expect((res.body as AddBooksResponse).books).to.deep.eq([{ isbn }]);
    });
    BookStoreClient.getUser(userId, token).then((res) => {
      const { books } = res.body as UserDetails;
      expect(books).to.have.length(1);
      expect(books[0].isbn).to.eq(isbn);
    });
  });

  it('removes a book from the collection (204)', () => {
    BookStoreClient.addBooks(userId, [isbn], token);
    BookStoreClient.removeBook(userId, isbn, token).its('status').should('eq', 204);
    BookStoreClient.getUser(userId, token).its('body.books').should('be.empty');
  });

  it('rejects adding the same book twice (400 / code 1210)', () => {
    BookStoreClient.addBooks(userId, [isbn], token).its('status').should('eq', 201);
    BookStoreClient.addBooks(userId, [isbn], token).then((res) => {
      expect(res.status).to.eq(400);
      expect((res.body as ApiError).code).to.eq('1210');
    });
  });

  it('rejects adding an unknown ISBN (400 / code 1205)', () => {
    BookStoreClient.addBooks(userId, ['0000000000000'], token).then((res) => {
      expect(res.status).to.eq(400);
      expect((res.body as ApiError).code).to.eq('1205');
    });
  });

  it('rejects collection changes without a token (401 / code 1200)', () => {
    cy.request({
      method: 'POST',
      url: '/BookStore/v1/Books',
      failOnStatusCode: false,
      body: { userId, collectionOfIsbns: [{ isbn }] },
    }).then((res) => {
      expect(res.status).to.eq(401);
      expect((res.body as ApiError).code).to.eq('1200');
    });
  });

  it('rejects reading a user without a token (401 / code 1200)', () => {
    BookStoreClient.getUser(userId).then((res) => {
      expect(res.status).to.eq(401);
      expect((res.body as ApiError).message).to.eq('User not authorized!');
    });
  });
});

describe('API › Book Store › Account validation', () => {
  it('rejects a weak password (400 / code 1300)', () => {
    const { userName } = BookStoreClient.uniqueCredentials();
    BookStoreClient.createUser({ userName, password: 'weak' }).then((res) => {
      expect(res.status).to.eq(400);
      expect((res.body as ApiError).code).to.eq('1300');
    });
  });

  it('rejects a duplicate username (406 / code 1204)', () => {
    const credentials = BookStoreClient.uniqueCredentials();
    BookStoreClient.createUser(credentials).then((created) => {
      const { userID } = created.body as CreatedUser;
      BookStoreClient.createUser(credentials).then((res) => {
        expect(res.status).to.eq(406);
        expect((res.body as ApiError).code).to.eq('1204');
      });
      BookStoreClient.generateToken(credentials).then((tokenRes) => {
        BookStoreClient.deleteUser(userID, (tokenRes.body as TokenResponse).token!);
      });
    });
  });

  it('does not issue a token for wrong credentials (Failed status, null token)', () => {
    BookStoreClient.generateToken({ userName: 'nobody_here', password: 'Wrong!Pass123' }).then(
      (res) => {
        const body = res.body as TokenResponse;
        expect(body.status).to.eq('Failed');
        expect(body.token).to.be.null;
      },
    );
  });
});
