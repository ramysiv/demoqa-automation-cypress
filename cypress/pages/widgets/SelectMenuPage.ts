import { BasePage } from '../BasePage';

export class SelectMenuPage extends BasePage {
  protected readonly path = '/select-menu';
  protected readonly heading = 'Select Menu';

  /** React-Select: open the control by its stable container id and click an option by text. */
  pickReactOption(containerSelector: string, option: string): this {
    cy.get(containerSelector).click();
    cy.contains('[id*="-option-"]', option).click();
    return this;
  }

  expectReactValue(containerSelector: string, text: string): this {
    cy.get(containerSelector).should('contain.text', text);
    return this;
  }

  /** Native `<select>` helpers. */
  selectOld(label: string): this {
    cy.get('#oldSelectMenu').select(label);
    return this;
  }

  selectCars(labels: string[]): this {
    cy.get('#cars').select(labels);
    return this;
  }

  typeInMultiselect(option: string): this {
    this.multiselect().find('input').first().type(`${option}{enter}`, { force: true });
    return this;
  }

  /** The React multi-select has no id: locate it from its caption. */
  multiselect() {
    return cy.contains('p', 'Multiselect drop down').parent();
  }
}
