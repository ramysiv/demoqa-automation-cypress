import { BasePage } from './BasePage';

/**
 * NOTE: DemoQA's own "valid" image/link are currently broken on the live site
 * (the image path falls through to the SPA's HTML and `http://demoqa.com`
 * answers 500). The tests therefore verify *behaviour* (is the asset really an
 * image? what status does the target return?) instead of trusting the labels.
 */
export class BrokenLinksImagesPage extends BasePage {
  protected readonly path = '/broken';
  protected readonly heading = 'Broken Links - Images';

  validImage() {
    return cy.contains('p', 'Valid image').next('img');
  }

  brokenImage() {
    return cy.contains('p', 'Broken image').next('img');
  }

  validLink() {
    return cy.contains('a', 'Click Here for Valid Link');
  }

  brokenLink() {
    return cy.contains('a', 'Click Here for Broken Link');
  }

  /** The ToolsQA logo in the page header: a known-good image used as the control sample. */
  logo() {
    return cy.get('header img').first();
  }
}
