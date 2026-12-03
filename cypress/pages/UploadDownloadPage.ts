import { BasePage } from './BasePage';

export class UploadDownloadPage extends BasePage {
  protected readonly path = '/upload-download';
  protected readonly heading = 'Upload and Download';

  upload(file: string | Cypress.FileReferenceObject): this {
    cy.get('#uploadFile').selectFile(file);
    return this;
  }

  expectUploaded(fileName: string): this {
    cy.get('#uploadedFilePath').should('contain.text', fileName);
    return this;
  }

  download(): this {
    cy.get('#downloadButton').click();
    return this;
  }
}
