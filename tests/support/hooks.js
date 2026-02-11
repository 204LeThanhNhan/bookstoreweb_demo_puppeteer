// tests/support/hooks.js
const { Before, After } = require('@cucumber/cucumber');

Before(async function () {
  await this.openBrowser();
});

After(async function (scenario) {
  // Chụp screenshot khi test thất bại
  if (scenario.result.status === 'FAILED') {
    await this.shot(`FAIL_${scenario.pickle.name.replace(/\s+/g, '_')}`);
  }
  await this.closeBrowser();
});
