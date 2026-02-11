// tests/support/world.js
const { setWorldConstructor, World } = require('@cucumber/cucumber');
const puppeteer = require('puppeteer');
const fs   = require('fs');
const path = require('path');

const SHOT_DIR = path.join(__dirname, '../../screenshots/cucumber');
if (!fs.existsSync(SHOT_DIR)) fs.mkdirSync(SHOT_DIR, { recursive: true });

class BookstoreWorld extends World {
  constructor(options) {
    super(options);
    this.browser  = null;
    this.page     = null;
    this.baseUrl  = 'http://localhost:3000';
    this.shotDir  = SHOT_DIR;
    this._shotIdx = 0;
  }

  async openBrowser() {
    this.browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      defaultViewport: { width: 1280, height: 800 },
    });
    this.page = await this.browser.newPage();
  }

  async closeBrowser() {
    if (this.browser) await this.browser.close();
  }

  async shot(name) {
    this._shotIdx++;
    const idx  = String(this._shotIdx).padStart(2, '0');
    const file = path.join(this.shotDir, `${idx}_${name}.png`);
    await this.page.screenshot({ path: file, fullPage: false });
    console.log(`  📸 screenshots/cucumber/${idx}_${name}.png`);
    // Attach vào Cucumber report
    const imgBuf = fs.readFileSync(file);
    this.attach(imgBuf.toString('base64'), 'image/png');
    return file;
  }
}

setWorldConstructor(BookstoreWorld);
