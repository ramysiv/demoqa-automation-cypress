import { NestedFramesPage } from '../../pages/FramesPage';

describe('Alerts, Frame & Windows › Nested Frames', () => {
  const page = new NestedFramesPage();

  beforeEach(() => {
    page.visit();
  });

  it('shows the parent frame text', () => {
    page.parentBody().should('contain.text', 'Parent frame');
  });

  it('shows the child frame text inside the parent frame', () => {
    page.childBody().should('contain.text', 'Child Iframe');
  });
});
