import { SelectablePage } from '../../pages/SelectablePage';

describe('Interactions › Selectable', () => {
  const page = new SelectablePage();

  beforeEach(() => {
    page.visit();
  });

  it('selects and unselects items in the list', () => {
    page.toggleItem('#verticalListContainer', 'Morbi leo risus');
    page.expectActive('#verticalListContainer', 'Morbi leo risus');
    page.toggleItem('#verticalListContainer', 'Morbi leo risus');
    page.expectInactive('#verticalListContainer', 'Morbi leo risus');
  });

  it('allows several list items to be selected at once', () => {
    page.toggleItem('#verticalListContainer', 'Cras justo odio');
    page.toggleItem('#verticalListContainer', 'Porta ac consectetur ac');
    page.expectActive('#verticalListContainer', 'Cras justo odio');
    page.expectActive('#verticalListContainer', 'Porta ac consectetur ac');
  });

  it('selects items in the grid tab', () => {
    page.openTab('grid').toggleItem('#gridContainer', 'Five');
    page.expectActive('#gridContainer', 'Five');
    page.expectInactive('#gridContainer', 'One');
  });
});
