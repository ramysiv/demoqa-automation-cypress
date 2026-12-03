import type { Credentials } from './types';

/**
 * Thin typed wrapper around DemoQA's REST API.
 * Every method returns the raw `cy.request` response so specs decide what to assert.
 * `failOnStatusCode` is disabled everywhere: negative tests need to inspect 4xx bodies.
 */
export class BookStoreClient {
  private static request<T = unknown>(
    options: Partial<Cypress.RequestOptions>,
  ): Cypress.Chainable<Cypress.Response<T>> {
    return cy.request<T>({ failOnStatusCode: false, ...options } as Cypress.RequestOptions);
  }

  private static bearer(token: string) {
    return { Authorization: `Bearer ${token}` };
  }

  /** A unique, policy-compliant credential pair so parallel runs never collide. */
  static uniqueCredentials(prefix = 'cy'): Credentials {
    const suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
    return { userName: `${prefix}_${suffix}`, password: 'Qa!Auto2026#x' };
  }

  // ----- Books (public) -----
  static listBooks() {
    return this.request({ method: 'GET', url: '/BookStore/v1/Books' });
  }

  static getBook(isbn: string) {
    return this.request({ method: 'GET', url: '/BookStore/v1/Book', qs: { ISBN: isbn } });
  }

  // ----- Account -----
  static createUser(credentials: Credentials) {
    return this.request({ method: 'POST', url: '/Account/v1/User', body: credentials });
  }

  static generateToken(credentials: Credentials) {
    return this.request({ method: 'POST', url: '/Account/v1/GenerateToken', body: credentials });
  }

  static isAuthorized(credentials: Credentials) {
    return this.request<boolean>({
      method: 'POST',
      url: '/Account/v1/Authorized',
      body: credentials,
    });
  }

  static getUser(userId: string, token?: string) {
    return this.request({
      method: 'GET',
      url: `/Account/v1/User/${userId}`,
      headers: token ? this.bearer(token) : {},
    });
  }

  static deleteUser(userId: string, token: string) {
    return this.request({
      method: 'DELETE',
      url: `/Account/v1/User/${userId}`,
      headers: this.bearer(token),
    });
  }

  // ----- Books (authenticated) -----
  static addBooks(userId: string, isbns: string[], token: string) {
    return this.request({
      method: 'POST',
      url: '/BookStore/v1/Books',
      headers: this.bearer(token),
      body: { userId, collectionOfIsbns: isbns.map((isbn) => ({ isbn })) },
    });
  }

  static removeBook(userId: string, isbn: string, token: string) {
    return this.request({
      method: 'DELETE',
      url: '/BookStore/v1/Book',
      headers: this.bearer(token),
      body: { userId, isbn },
    });
  }
}
