// jest-puppeteer.config.js
module.exports = {
  server: {
    command: 'node server.js',
    port:    3000,
    launchTimeout: 10000,
  },
  launch: {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1280, height: 800 },
  },
};
