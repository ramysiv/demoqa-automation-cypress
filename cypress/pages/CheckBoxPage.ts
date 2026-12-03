import { BasePage } from './BasePage';

export class CheckBoxPage extends BasePage {
  protected readonly path = '/checkbox';
  protected readonly heading = 'Check Box';

  private node(label: string) {
    return cy.contains('.rc-tree-title', new RegExp(`^${label}$`)).closest('[role="treeitem"]');
  }

  /** Expand a tree node by its visible label (e.g. `Home`, `Desktop`). */
  expand(label: string): this {
    this.node(label).find('.rc-tree-switcher').click();
    return this;
  }

  /** Tick / untick the checkbox of a node by its visible label. */
  toggle(label: string): this {
    this.node(label).find('.rc-tree-checkbox').click();
    return this;
  }

  expectVisibleNode(label: string): this {
    cy.contains('.rc-tree-title', label).should('be.visible');
    return this;
  }

  expectHiddenNode(label: string): this {
    cy.contains('.rc-tree-title', label).should('not.exist');
    return this;
  }

  expectResult(items: string[]): this {
    cy.get('#result .text-success').should(($els) => {
      const selected = [...$els].map((el) => el.textContent!.trim());
      expect(selected).to.have.members(items);
    });
    return this;
  }

  expectNoResult(): this {
    cy.get('#result').should('not.exist');
    return this;
  }
}
