// tests/mocha/bookstore.test.js
// ─────────────────────────────────────────────────────────────────────────────
// Test suite: Nhà sách PageTurn – Mocha + Chai + Puppeteer
// Chạy lệnh: npm run test:mocha
// Screenshot lưu tại: screenshots/mocha/
// ─────────────────────────────────────────────────────────────────────────────

const puppeteer = require('puppeteer');
const { expect } = require('chai');
const fs   = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3000';
const SHOT_DIR = path.join(__dirname, '../../screenshots/mocha');

if (!fs.existsSync(SHOT_DIR)) fs.mkdirSync(SHOT_DIR, { recursive: true });

async function shot(page, name) {
  const file = path.join(SHOT_DIR, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  console.log(`  📸 screenshots/mocha/${name}.png`);
}

// ═════════════════════════════════════════════════════════════════════════════
describe('🔖 Bookstore – Mocha + Chai Tests', function () {
  this.timeout(30000);
  let browser, page;

  before(async function () {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      defaultViewport: { width: 1280, height: 800 },
    });
    page = await browser.newPage();
    await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
    console.log('\n  ✅ Browser launched, page ready');
  });

  after(async function () {
    await browser.close();
    console.log('\n  🛑 Browser closed');
  });

  // ── NHÓM 1: Trang chủ ────────────────────────────────────────────────────
  describe('1. Trang chủ', function () {

    it('1.1 – Title chứa "PageTurn"', async function () {
      const title = await page.title();
      expect(title).to.include('PageTurn');
      await shot(page, 'mocha_01_title');
    });

    it('1.2 – Navbar tồn tại và có search bar', async function () {
      const searchInput = await page.$('#search-input');
      const searchBtn   = await page.$('#search-btn');
      expect(searchInput).to.not.be.null;
      expect(searchBtn).to.not.be.null;
    });

    it('1.3 – Product grid có 6 sách', async function () {
      const cards = await page.$$('.book-card');
      expect(cards.length).to.equal(6);
      await shot(page, 'mocha_02_product_grid');
    });

    it('1.4 – Mỗi sách có nút "Thêm"', async function () {
      const btns = await page.$$('.add-to-cart');
      expect(btns.length).to.equal(6);
    });
  });

  // ── NHÓM 2: Lọc theo thể loại ────────────────────────────────────────────
  describe('2. Lọc thể loại', function () {

    it('2.1 – Click "Văn học" chỉ hiện sách văn học', async function () {
      await page.click('[data-cat="van-hoc"]');
      await page.waitForTimeout(300);

      const visible = await page.$$eval('.book-card', cards =>
        cards.filter(c => c.style.display !== 'none').length
      );
      expect(visible).to.be.greaterThan(0);
      await shot(page, 'mocha_03_filter_vanhoc');
    });

    it('2.2 – Click "Tất cả" hiện lại đủ 6 sách', async function () {
      await page.click('[data-cat="all"]');
      await page.waitForTimeout(300);

      const visible = await page.$$eval('.book-card', cards =>
        cards.filter(c => c.style.display !== 'none').length
      );
      expect(visible).to.equal(6);
      await shot(page, 'mocha_04_filter_all');
    });
  });

  // ── NHÓM 3: Giỏ hàng ─────────────────────────────────────────────────────
  describe('3. Giỏ hàng', function () {

    it('3.1 – Thêm sách vào giỏ, cart-count tăng', async function () {
      const before = await page.$eval('#cart-count', el => parseInt(el.textContent));
      await page.click('[data-book-id="1"].add-to-cart');
      await page.waitForTimeout(300);
      const after = await page.$eval('#cart-count', el => parseInt(el.textContent));
      expect(after).to.equal(before + 1);
      await shot(page, 'mocha_05_cart');
    });

    it('3.2 – Toast thông báo xuất hiện sau khi thêm', async function () {
      await page.click('[data-book-id="2"].add-to-cart');
      await page.waitForTimeout(200);
      const toastVisible = await page.$eval('#toast', el =>
        el.classList.contains('show')
      );
      expect(toastVisible).to.be.true;
      await shot(page, 'mocha_06_toast');
    });
  });

  // ── NHÓM 4: Đăng nhập ────────────────────────────────────────────────────
  describe('4. Đăng nhập', function () {

    beforeEach(async function () {
      // Đảm bảo modal đang mở trước mỗi test
      const isOpen = await page.$eval('#login-modal', el =>
        el.classList.contains('open')
      );
      if (!isOpen) await page.click('#login-link');
      await page.waitForTimeout(200);
      // Reset form
      await page.$eval('#username', el => el.value = '');
      await page.$eval('#password', el => el.value = '');
      await page.$eval('#login-error', el => el.textContent = '');
    });

    it('4.1 – Login modal mở khi click "Đăng nhập"', async function () {
      const isOpen = await page.$eval('#login-modal', el =>
        el.classList.contains('open')
      );
      expect(isOpen).to.be.true;
      await shot(page, 'mocha_07_login_modal');
    });

    it('4.2 – Bỏ trống form hiển thị lỗi', async function () {
      await page.click('#login-btn');
      await page.waitForTimeout(300);
      const errText = await page.$eval('#login-error', el => el.textContent);
      expect(errText).to.not.be.empty;
      await shot(page, 'mocha_08_login_empty_error');
    });

    it('4.3 – Sai mật khẩu hiển thị lỗi', async function () {
      await page.type('#username', 'testuser');
      await page.type('#password', 'wrongpass');
      await page.click('#login-btn');
      await page.waitForTimeout(300);

      const errText = await page.$eval('#login-error', el => el.textContent);
      expect(errText).to.include('không đúng');
      await shot(page, 'mocha_09_login_wrong_pass');
    });

    it('4.4 – Đúng tài khoản hiển thị thông báo thành công', async function () {
      await page.type('#username', 'testuser');
      await page.type('#password', 'password123');
      await page.click('#login-btn');
      await page.waitForTimeout(400);

      const sucVisible = await page.$eval('#login-success', el =>
        el.style.display !== 'none' && el.textContent.length > 0
      );
      expect(sucVisible).to.be.true;
      await shot(page, 'mocha_10_login_success');
    });
  });
});
