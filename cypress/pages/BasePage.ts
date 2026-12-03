/**
 * Shared behaviour for every page object: navigation, toasts and small
 * helpers that wrap React-Select / react-datepicker quirks on DemoQA.
 */
export abstract class BasePage {
  /** Path relative to `baseUrl`. */
  protected abstract readonly path: string;
  /** Text expected in the page heading once loaded. */
  protected abstract readonly heading: string;

  visit(): this {
    cy.visit(this.path);
    cy.get('h1', { timeout: 20_000 }).should('contain.text', this.heading);
    return this;
  }

  /** Clear then type, as two commands (chaining after `.clear()` is unsafe in Cypress). */
  protected typeInto(selector: string, text: string): void {
    cy.get(selector).clear();
    cy.get(selector).type(text);
  }

  /** Pick an option of a react-select by typing into it and pressing Enter. */
  protected selectReactOption(inputSelector: string, text: string): void {
    cy.get(inputSelector).type(`${text}{enter}`, { force: true });
  }
}
