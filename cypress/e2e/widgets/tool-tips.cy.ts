import { ToolTipsPage } from '../../pages/widgets/ToolTipsPage';

describe('Widgets › Tool Tips', () => {
  const page = new ToolTipsPage();

  beforeEach(() => {
    page.visit();
  });

  it('shows a tooltip when hovering the button', () => {
    page.hover('#toolTipButton').expectTooltip('You hovered over the Button');
  });

  it('shows a tooltip when hovering the text field', () => {
    page.hover('#toolTipTextField').expectTooltip('You hovered over the text field');
  });

  it('shows a tooltip for the first link inside the paragraph', () => {
    page.hoverLink('Contrary').expectTooltip('You hovered over the Contrary');
  });

  it('shows a tooltip for the numeric link inside the paragraph', () => {
    page.hoverLink('1.10.32').expectTooltip('You hovered over the 1.10.32');
  });

  it('shows no tooltip until the user hovers', () => {
    cy.get('.tooltip-inner').should('not.exist');
  });
});
