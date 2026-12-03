import { SliderPage } from '../../pages/widgets/SliderPage';

describe('Widgets › Slider', () => {
  const page = new SliderPage();

  beforeEach(() => {
    page.visit();
  });

  it('starts at 25', () => {
    page.expectValue(25);
  });

  it('moves to a value in the middle of the range', () => {
    page.setValue(80).expectValue(80);
  });

  it('reaches both extremes', () => {
    page.setValue(100).expectValue(100);
    page.setValue(0).expectValue(0);
  });

  it('shows the value in the tooltip label as well', () => {
    page.setValue(42).expectValue(42);
    cy.get('.range-slider__tooltip__label').should('have.text', '42');
  });
});
