import { ProgressBarPage } from '../../pages/widgets/ProgressBarPage';

describe('Widgets › Progress Bar', () => {
  const page = new ProgressBarPage();

  beforeEach(() => {
    page.visit();
  });

  it('starts at 0% with a "Start" button', () => {
    page.expectValue(0).expectButton('Start');
  });

  it('shows progress after starting and can be stopped', () => {
    page.clickButton().expectButton('Stop').expectProgressAbove(0);
    page.clickButton().expectButton('Start');
  });

  it('reaches 100%, offers Reset, and Reset restarts the bar', () => {
    page.clickButton().waitUntilComplete().expectResetVisible();
    page.clickReset().expectRestarted().expectButton('Start');
  });
});
