import { BasePage } from '../BasePage';

export class SliderPage extends BasePage {
  protected readonly path = '/slider';
  protected readonly heading = 'Slider';

  /**
   * Range inputs ignore synthetic key presses, and React tracks `value` itself, so we use the
   * native value setter + `input`/`change` events — the same path a real drag takes.
   */
  setValue(value: number): this {
    cy.get('#slider').then(($el) => {
      const el = $el[0] as HTMLInputElement;
      const win = el.ownerDocument.defaultView as Window & typeof globalThis;
      const setter = Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, 'value')!.set!;
      setter.call(el, String(value));
      el.dispatchEvent(new win.Event('input', { bubbles: true }));
      el.dispatchEvent(new win.Event('change', { bubbles: true }));
    });
    return this;
  }

  expectValue(value: number): this {
    cy.get('#sliderValue').should('have.value', String(value));
    cy.get('#slider').should('have.value', String(value));
    return this;
  }
}
