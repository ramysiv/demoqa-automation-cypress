import { ModalDialogsPage } from '../../pages/FramesPage';

describe('Alerts, Frame & Windows › Modal Dialogs', () => {
  const page = new ModalDialogsPage();

  beforeEach(() => {
    page.visit();
  });

  it('opens and closes the small modal', () => {
    page.openSmall();
    page.modal().should('contain.text', 'Small Modal').and('contain.text', 'This is a small modal');
    page.closeSmall();
  });

  it('opens and closes the large modal', () => {
    page.openLarge();
    page
      .modal()
      .should('contain.text', 'Large Modal')
      .and('contain.text', 'Lorem Ipsum is simply dummy text');
    page.closeLarge();
  });

  it('closes a modal with the header close button', () => {
    page.openSmall();
    cy.get('.modal-header .btn-close').click();
    cy.get('.modal-content').should('not.exist');
  });
});
