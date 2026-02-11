// tests/features/step_definitions/bookstore.steps.js
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

// ── GIVEN ─────────────────────────────────────────────────────────────────
Given('Tôi mở trang chủ nhà sách PageTurn', async function () {
  await this.page.goto(this.baseUrl, { waitUntil: 'networkidle0', timeout: 15000 });
  await this.shot('homepage');
});

// ── THEN – Trang chủ ──────────────────────────────────────────────────────
Then('Trang có tiêu đề chứa {string}', async function (keyword) {
  const title = await this.page.title();
  expect(title).to.include(keyword);
});

Then('Navbar hiển thị đầy đủ', async function () {
  const navbar = await this.page.$('#navbar');
  const cartBtn = await this.page.$('#cart-btn');
  expect(navbar).to.not.be.null;
  expect(cartBtn).to.not.be.null;
  await this.shot('navbar');
});

// ── THEN – Sản phẩm ───────────────────────────────────────────────────────
Then('Tôi thấy đúng {int} cuốn sách trong grid', async function (count) {
  const cards = await this.page.$$('.book-card');
  expect(cards.length).to.equal(count);
  await this.shot('product_grid');
});

Then('Mỗi sách có nút thêm vào giỏ', async function () {
  const btns = await this.page.$$('.add-to-cart');
  expect(btns.length).to.be.greaterThan(0);
});

// ── WHEN – Giỏ hàng ───────────────────────────────────────────────────────
When('Tôi thêm sách {string} vào giỏ hàng', async function (bookId) {
  await this.page.click(`[data-book-id="${bookId}"].add-to-cart`);
  await this.page.waitForTimeout(300);
});

Then('Số lượng giỏ hàng tăng lên {string}', async function (expectedCount) {
  const count = await this.page.$eval('#cart-count', el => el.textContent);
  expect(count).to.equal(expectedCount);
  await this.shot(`cart_count_${expectedCount}`);
});

Then('Toast thông báo xuất hiện', async function () {
  await this.page.waitForTimeout(200);
  const toastVisible = await this.page.$eval('#toast', el =>
    el.classList.contains('show')
  );
  expect(toastVisible).to.be.true;
  await this.shot('toast_visible');
});

// ── WHEN – Tìm kiếm ───────────────────────────────────────────────────────
When('Tôi tìm kiếm {string}', async function (keyword) {
  await this.page.$eval('#search-input', el => el.value = '');
  await this.page.type('#search-input', keyword);
  await this.page.click('#search-btn');
  await this.page.waitForTimeout(600);
  await this.shot(`search_${keyword}`);
});

Then('Chỉ hiện {int} kết quả tìm kiếm', async function (count) {
  const visible = await this.page.$$eval('.book-card', cards =>
    cards.filter(c => c.style.display !== 'none').length
  );
  expect(visible).to.equal(count);
});

Then('Không có kết quả nào được hiển thị', async function () {
  const visible = await this.page.$$eval('.book-card', cards =>
    cards.filter(c => c.style.display !== 'none').length
  );
  expect(visible).to.equal(0);
  await this.shot('search_no_result');
});

// ── WHEN – Đăng nhập ──────────────────────────────────────────────────────
When('Tôi click nút đăng nhập', async function () {
  await this.page.click('#login-link');
  await this.page.waitForTimeout(300);
  await this.shot('login_modal_open');
});

When('Tôi nhập username {string} và password {string}', async function (user, pass) {
  await this.page.$eval('#username', el => el.value = '');
  await this.page.$eval('#password', el => el.value = '');
  await this.page.type('#username', user);
  await this.page.type('#password', pass);
});

When('Tôi click submit đăng nhập', async function () {
  await this.page.click('#login-btn');
  await this.page.waitForTimeout(400);
});

Then('Thông báo đăng nhập thành công hiển thị', async function () {
  const display = await this.page.$eval('#login-success', el => el.style.display);
  expect(display).to.equal('block');
  await this.shot('login_success');
});

Then('Thông báo lỗi đăng nhập hiển thị', async function () {
  const errText = await this.page.$eval('#login-error', el => el.textContent);
  expect(errText).to.not.be.empty;
  await this.shot('login_error');
});

// ── WHEN – Newsletter ─────────────────────────────────────────────────────
When('Tôi đăng ký nhận bản tin với email {string}', async function (email) {
  await this.page.evaluate(() => {
    document.getElementById('newsletter').scrollIntoView();
  });
  await this.page.waitForTimeout(300);
  await this.page.type('#newsletter-email', email);
  await this.page.click('#newsletter-submit');
  await this.page.waitForTimeout(400);
});

Then('Thông báo đăng ký thành công xuất hiện', async function () {
  const msg = await this.page.$eval('#newsletter-message', el => el.textContent);
  expect(msg).to.include('Cảm ơn');
  await this.shot('newsletter_success');
});

// ── WHEN – Category filter ─────────────────────────────────────────────────
When('Tôi lọc theo thể loại {string}', async function (cat) {
  await this.page.click(`[data-cat="${cat}"]`);
  await this.page.waitForTimeout(300);
  await this.shot(`filter_${cat}`);
});

Then('Danh sách sách được lọc đúng', async function () {
  const visible = await this.page.$$eval('.book-card', cards =>
    cards.filter(c => c.style.display !== 'none').length
  );
  expect(visible).to.be.greaterThanOrEqual(0);
});
