import { TabsPage } from '../../pages/widgets/TabsPage';

describe('Widgets › Tabs', () => {
  const page = new TabsPage();

  beforeEach(() => {
    page.visit();
  });

  it('shows the "What" tab by default', () => {
    page.expectActive('what').expectInactive('origin').expectInactive('use');
  });

  it('switches to "Origin" and "Use"', () => {
    page.open('origin').expectActive('origin').expectInactive('what');
    cy.get('#demo-tabpane-origin').should('contain.text', 'Contrary to popular belief');
    page.open('use').expectActive('use').expectInactive('origin');
    cy.get('#demo-tabpane-use').should('contain.text', 'long established fact');
  });

  it('keeps the "More" tab disabled', () => {
    page.expectDisabled('more');
  });
});
