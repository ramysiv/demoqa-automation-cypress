import { BrokenLinksImagesPage } from '../../pages/BrokenLinksImagesPage';

/** True when the browser decoded the image (a failed/non-image response has naturalWidth 0). */
const isRendered = ($img: JQuery<HTMLElement>) => {
  const img = $img[0] as HTMLImageElement;
  return img.complete && img.naturalWidth > 0;
};

describe('Elements › Broken Links - Images', () => {
  const page = new BrokenLinksImagesPage();

  beforeEach(() => {
    page.visit();
  });

  it('lists the two images and the two links of the exercise', () => {
    page.validImage().should('have.attr', 'src', '/images/Toolsqa.jpg');
    page.brokenImage().should('have.attr', 'src', '/images/Toolsqa_1.jpg');
    page.validLink().should('have.attr', 'href', 'http://demoqa.com');
    page.brokenLink().should('have.attr', 'href').and('include', '/status_codes/500');
  });

  it('detects a correctly rendered image (control: site logo)', () => {
    page.logo().should(($img) => {
      expect(isRendered($img), 'logo rendered').to.equal(true);
    });
  });

  it('detects a broken image: the non-existent asset is not served as an image', () => {
    page.brokenImage().should(($img) => {
      expect(isRendered($img), 'broken image rendered').to.equal(false);
    });
    cy.request({ url: '/images/Toolsqa_1.jpg', failOnStatusCode: false }).then((res) => {
      const contentType = String(res.headers['content-type'] ?? '');
      expect(res.status >= 400 || !contentType.startsWith('image/'), 'not an image').to.equal(true);
    });
  });

  it('the "valid" link target answers over HTTPS with 200', () => {
    page
      .validLink()
      .invoke('attr', 'href')
      .then((href) => cy.request(href!.replace('http://', 'https://')))
      .its('status')
      .should('eq', 200);
  });

  it('the broken link answers with an HTTP error status', () => {
    page
      .brokenLink()
      .invoke('attr', 'href')
      .then((href) => cy.request({ url: href!, failOnStatusCode: false }))
      .its('status')
      .should('be.gte', 400);
  });
});
