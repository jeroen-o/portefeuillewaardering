// Playwright-configuratie. De tool is één statisch HTML-bestand; een mini-server
// (tests/server.js) serveert de repo zodat ook de iframe-embedtest werkt.
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: 'tests',
  timeout: 60000,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: 'http://127.0.0.1:4173', trace: 'off', acceptDownloads: true },
  webServer: { command: 'node tests/server.js', url: 'http://127.0.0.1:4173/index.html', reuseExistingServer: !process.env.CI },
});
