import { AccordianPage } from '../../pages/widgets/AccordianPage';

describe('Widgets › Accordian', () => {
  const page = new AccordianPage();
  const first = 'What is Lorem Ipsum?';
  const second = 'Where does it come from?';
  const third = 'Why do we use it?';

  beforeEach(() => {
    page.visit();
  });

  it('opens the first section by default', () => {
    page.expectOpen(first).expectClosed(second).expectClosed(third);
  });

  it('opening a section closes the previous one', () => {
    page.toggle(second).expectOpen(second).expectClosed(first);
  });

  it('collapses an open section when its header is clicked again', () => {
    page.toggle(first).expectClosed(first);
  });

  it('shows the section content', () => {
    page.toggle(third);
    cy.contains('.accordion-item', third)
      .find('.accordion-body')
      .should('be.visible')
      .and('contain.text', 'long established fact');
  });
});
