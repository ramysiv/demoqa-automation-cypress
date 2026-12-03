import { UploadDownloadPage } from '../../pages/UploadDownloadPage';

describe('Elements › Upload and Download', () => {
  const page = new UploadDownloadPage();

  beforeEach(() => {
    page.visit();
  });

  it('uploads a file from disk with cy.selectFile', () => {
    page.upload('cypress/fixtures/sampleFile.txt').expectUploaded('sampleFile.txt');
  });

  it('uploads an in-memory file with a custom name', () => {
    page
      .upload({
        contents: Cypress.Buffer.from('generated at runtime'),
        fileName: 'runtime.txt',
        mimeType: 'text/plain',
      })
      .expectUploaded('runtime.txt');
  });

  it('downloads the sample file and stores it on disk', () => {
    const downloaded = `${Cypress.config('downloadsFolder')}/sampleFile.jpeg`;
    page.download();
    cy.readFile(downloaded, null, { timeout: 15_000 }).should('have.length.greaterThan', 0);
  });
});
