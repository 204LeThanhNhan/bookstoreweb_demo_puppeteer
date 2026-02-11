// tests/jest/bookstore.test.js
// ─────────────────────────────────────────────────────────────────────────────
// Test suite: Nhà sách PageTurn – Jest + Puppeteer
// Chạy lệnh: npm run test:jest
// Screenshot lưu tại: screenshots/jest/
// ─────────────────────────────────────────────────────────────────────────────

const puppeteer = require('puppeteer');
const fs        = require('fs');
const path      = require('path');

const BASE_URL    = 'http://localhost:3000';
const SHOT_DIR    = path.join(__dirname, '../../screenshots/jest');
const TIMEOUT_MS  = 15000;

// Tạo thư mục screenshot nếu chưa có
if (!fs.existsSync(SHOT_DIR)) fs.mkdirSync(SHOT_DIR, { recursive: true });

// ── Helper: chụp screenshot ───────────────────────────────────────────────
async function shot(page, name) {
  const file = path.join(SHOT_DIR, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  console.log(`  📸 Screenshot: screenshots/jest/${name}.png`);
  return file;
}

// ═════════════════════════════════════════════════════════════════════════════
describe('🏠 1. TRANG CHỦ – Homepage Tests', () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      defaultViewport: { width: 1280, height: 800 },
    });
    page = await browser.newPage();
  });

  afterAll(async () => { await browser.close(); });

  // ── Test 1.1 ──────────────────────────────────────────────────────────────
  test('1.1 – Trang tải thành công và có tiêu đề đúng', async () => {
    await page.goto(BASE_URL, { waitUntil: 'networkidle0', timeout: TIMEOUT_MS });
    const title = await page.title();
    expect(title).toContain('PageTurn');
    await shot(page, '01_homepage_full');
  });

  // ── Test 1.2 ──────────────────────────────────────────────────────────────
  test('1.2 – Navbar hiển thị đúng các thành phần', async () => {
    const navbar = await page.$('#navbar');
    const brand  = await page.$('#navbar .brand');
    const cartBtn = await page.$('#cart-btn');
    expect(navbar).not.toBeNull();
    expect(brand).not.toBeNull();
    expect(cartBtn).not.toBeNull();
    await shot(page, '02_navbar');
  });

  // ── Test 1.3 ──────────────────────────────────────────────────────────────
  test('1.3 – Hero section hiển thị đúng', async () => {
    const hero    = await page.$('#hero');
    const heroH1  = await page.$('#hero-text h1');
    const heroBtn = await page.$('#hero-shop-btn');
    expect(hero).not.toBeNull();
    const h1Text = await page.$eval('#hero-text h1', el => el.textContent);
    expect(h1Text).toContain('trang sách');
    expect(heroBtn).not.toBeNull();
    await shot(page, '03_hero_section');
  });

  // ── Test 1.4 ──────────────────────────────────────────────────────────────
  test('1.4 – Grid sản phẩm có đủ 6 sách', async () => {
    const cards = await page.$$('.book-card');
    expect(cards.length).toBe(6);
    await shot(page, '04_product_grid');
  });
});

// ═════════════════════════════════════════════════════════════════════════════
describe('🔍 2. TÌM KIẾM – Search Tests', () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox'],
      defaultViewport: { width: 1280, height: 800 },
    });
    page = await browser.newPage();
    await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  });

  afterAll(async () => { await browser.close(); });

  // ── Test 2.1 ──────────────────────────────────────────────────────────────
  test('2.1 – Tìm kiếm "Sapiens" hiển thị đúng kết quả', async () => {
    await page.click('#search-input');
    await page.type('#search-input', 'Sapiens');
    await page.click('#search-btn');
    await page.waitForTimeout(600);

    // Chỉ book-card của Sapiens được hiện
    const visible = await page.$$eval('.book-card', cards =>
      cards.filter(c => c.style.display !== 'none').length
    );
    expect(visible).toBe(1);
    await shot(page, '05_search_sapiens');
  });

  // ── Test 2.2 ──────────────────────────────────────────────────────────────
  test('2.2 – Xoá từ khoá và tìm kiếm từ không tồn tại', async () => {
    await page.$eval('#search-input', el => el.value = '');
    await page.type('#search-input', 'xyznotexist');
    await page.click('#search-btn');
    await page.waitForTimeout(600);

    const visible = await page.$$eval('.book-card', cards =>
      cards.filter(c => c.style.display !== 'none').length
    );
    expect(visible).toBe(0);
    await shot(page, '06_search_no_result');
  });
});

// ═════════════════════════════════════════════════════════════════════════════
describe('📚 3. GIỎ HÀNG – Add to Cart Tests', () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox'],
      defaultViewport: { width: 1280, height: 800 },
    });
    page = await browser.newPage();
    await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  });

  afterAll(async () => { await browser.close(); });

  // ── Test 3.1 ──────────────────────────────────────────────────────────────
  test('3.1 – Số lượng giỏ hàng ban đầu là 0', async () => {
    const count = await page.$eval('#cart-count', el => el.textContent);
    expect(count).toBe('0');
  });

  // ── Test 3.2 ──────────────────────────────────────────────────────────────
  test('3.2 – Thêm 1 sách, giỏ hàng tăng lên 1', async () => {
    await page.click('[data-book-id="1"].add-to-cart');
    await page.waitForTimeout(400);
    const count = await page.$eval('#cart-count', el => el.textContent);
    expect(count).toBe('1');
    await shot(page, '07_cart_add_one');
  });

  // ── Test 3.3 ──────────────────────────────────────────────────────────────
  test('3.3 – Thêm 2 sách nữa, giỏ hàng tăng lên 3', async () => {
    await page.click('[data-book-id="2"].add-to-cart');
    await page.click('[data-book-id="3"].add-to-cart');
    await page.waitForTimeout(400);
    const count = await page.$eval('#cart-count', el => el.textContent);
    expect(count).toBe('3');
    await shot(page, '08_cart_add_three');
  });
});

// ═════════════════════════════════════════════════════════════════════════════
describe('🔐 4. ĐĂNG NHẬP – Login Modal Tests', () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox'],
      defaultViewport: { width: 1280, height: 800 },
    });
    page = await browser.newPage();
    await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  });

  afterAll(async () => { await browser.close(); });

  // ── Test 4.1 ──────────────────────────────────────────────────────────────
  test('4.1 – Modal đăng nhập ẩn mặc định', async () => {
    const modal = await page.$('#login-modal');
    const hasOpen = await page.$eval('#login-modal', el =>
      el.classList.contains('open')
    );
    expect(hasOpen).toBe(false);
  });

  // ── Test 4.2 ──────────────────────────────────────────────────────────────
  test('4.2 – Click "Đăng nhập" mở modal', async () => {
    await page.click('#login-link');
    await page.waitForTimeout(300);
    const hasOpen = await page.$eval('#login-modal', el =>
      el.classList.contains('open')
    );
    expect(hasOpen).toBe(true);
    await shot(page, '09_login_modal_open');
  });

  // ── Test 4.3 ──────────────────────────────────────────────────────────────
  test('4.3 – Đăng nhập thất bại với tài khoản sai', async () => {
    await page.type('#username', 'wronguser');
    await page.type('#password', 'wrongpass');
    await page.click('#login-btn');
    await page.waitForTimeout(400);

    const errText = await page.$eval('#login-error', el => el.textContent);
    expect(errText).toContain('không đúng');
    await shot(page, '10_login_fail');
  });

  // ── Test 4.4 ──────────────────────────────────────────────────────────────
  test('4.4 – Đăng nhập thành công với tài khoản đúng', async () => {
    // Xoá input cũ
    await page.$eval('#username', el => el.value = '');
    await page.$eval('#password', el => el.value = '');

    await page.type('#username', 'testuser');
    await page.type('#password', 'password123');
    await page.click('#login-btn');
    await page.waitForTimeout(400);

    const sucDisplay = await page.$eval('#login-success', el => el.style.display);
    expect(sucDisplay).toBe('block');
    await shot(page, '11_login_success');
  });
});

// ═════════════════════════════════════════════════════════════════════════════
describe('📧 5. NEWSLETTER – Subscribe Tests', () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox'],
      defaultViewport: { width: 1280, height: 800 },
    });
    page = await browser.newPage();
    await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
  });

  afterAll(async () => { await browser.close(); });

  // ── Test 5.1 ──────────────────────────────────────────────────────────────
  test('5.1 – Đăng ký email hợp lệ thành công', async () => {
    await page.evaluate(() => {
      document.getElementById('newsletter').scrollIntoView();
    });
    await page.waitForTimeout(300);
    await page.type('#newsletter-email', 'test@example.com');
    await page.click('#newsletter-submit');
    await page.waitForTimeout(400);

    const msg = await page.$eval('#newsletter-message', el => el.textContent);
    expect(msg).toContain('Cảm ơn');
    await shot(page, '12_newsletter_success');
  });
});
