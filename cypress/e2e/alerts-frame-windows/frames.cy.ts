import { FramesPage } from '../../pages/FramesPage';

describe('Alerts, Frame & Windows › Frames', () => {
  const page = new FramesPage();

  beforeEach(() => {
    page.visit();
  });

  it('renders the large frame content', () => {
    page.frameHeading('#frame1').should('have.text', 'This is a sample page');
  });

  it('renders the small frame content', () => {
    page.frameHeading('#frame2').should('have.text', 'This is a sample page');
  });

  it('the two frames have different sizes', () => {
    page.frameWidth('#frame1').should('eq', '500px');
    page.frameWidth('#frame2').should('eq', '100px');
  });
});
