import { BasePage } from '../BasePage';

export class ProgressBarPage extends BasePage {
  protected readonly path = '/progress-bar';
  protected readonly heading = 'Progress Bar';

  private readonly bar = '#progressBar [role="progressbar"]';
  private readonly button = '#startStopButton';

  clickButton(): this {
    cy.get(this.button).click();
    return this;
  }

  /** The button's id switches from #startStopButton to #resetButton once the bar hits 100%. */
  clickReset(): this {
    cy.get('#resetButton').click();
    return this;
  }

  expectButton(label: 'Start' | 'Stop'): this {
    cy.get(this.button).should('have.text', label);
    return this;
  }

  expectResetVisible(): this {
    cy.get('#resetButton').should('be.visible').and('have.text', 'Reset');
    return this;
  }

  expectValue(percent: number): this {
    cy.get(this.bar).should('have.attr', 'aria-valuenow', String(percent));
    return this;
  }

  /**
   * After "Reset" DemoQA restarts the bar from 0 (it keeps counting up while the button says
   * "Start"), so "back at zero" can only be asserted as "far below where it was".
   */
  expectRestarted(): this {
    cy.get(this.bar).should(($bar) => {
      expect(Number($bar.attr('aria-valuenow'))).to.be.lessThan(40);
    });
    return this;
  }

  /** Wait (with retries, no sleeps) until the bar moves past `min` percent. */
  expectProgressAbove(min: number): this {
    cy.get(this.bar).should(($bar) => {
      expect(Number($bar.attr('aria-valuenow'))).to.be.greaterThan(min);
    });
    return this;
  }

  waitUntilComplete(): this {
    cy.get(this.bar, { timeout: 40_000 }).should('have.attr', 'aria-valuenow', '100');
    return this;
  }
}
