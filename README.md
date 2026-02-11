# 🔖 PageTurn Bookstore – Puppeteer Testing Demo

Web bán sách mẫu dùng để demo tích hợp Puppeteer với Jest, Mocha, Cucumber.

---

## 📁 CÂY THƯ MỤC

```
bookstore-demo/
│
├── public/
│   └── index.html              ← Web bán sách PageTurn (chạy trực tiếp)
│
├── tests/
│   ├── jest/
│   │   └── bookstore.test.js   ← Test bằng Jest + Puppeteer
│   │
│   ├── mocha/
│   │   └── bookstore.test.js   ← Test bằng Mocha + Chai + Puppeteer
│   │
│   ├── features/
│   │   ├── bookstore.feature             ← Kịch bản BDD (Gherkin)
│   │   └── step_definitions/
│   │       └── bookstore.steps.js        ← Implementation các step
│   │
│   ├── support/
│   │   ├── world.js            ← Puppeteer setup cho Cucumber
│   │   └── hooks.js            ← Before/After hooks
│   │
│   └── reports/
│       └── cucumber-report.html  ← Report HTML (tự tạo sau khi chạy test)
│
├── screenshots/                ← 📸 ẢNH DEMO – LƯU Ở ĐÂY
│   ├── jest/                   ← Screenshot từ Jest tests
│   ├── mocha/                  ← Screenshot từ Mocha tests
│   └── cucumber/               ← Screenshot từ Cucumber tests
│
├── logs/                       ← Log files (nếu dùng Winston)
│
├── server.js                   ← Static file server (Node.js)
├── jest-puppeteer.config.js    ← Cấu hình Jest + Puppeteer
├── cucumber.json               ← Cấu hình Cucumber
├── package.json
└── README.md
```

---

## 🚀 HƯỚNG DẪN CHẠY

### Bước 1: Cài đặt dependencies

```bash
cd bookstore-demo
npm install
```

> ⏳ Lần đầu sẽ lâu vì npm tải Chromium (~170MB)

---

### Bước 2: Khởi chạy web

```bash
node server.js
```

Mở trình duyệt vào: **http://localhost:3000**

```
╔══════════════════════════════════════════╗
║   🔖  PageTurn Bookstore – Server Ready  ║
║   👉  http://localhost:3000              ║
║   Ctrl+C để dừng server                  ║
╚══════════════════════════════════════════╝
```

> 💡 Để dễ chụp ảnh, mở web rồi chụp thủ công theo từng tính năng bên dưới.

---

### Bước 3: Chạy tests và lấy ảnh tự động

#### ▶ Jest (khuyên dùng để demo)

```bash
# Terminal 1: Khởi động server
node server.js

# Terminal 2: Chạy test
npx jest tests/jest/bookstore.test.js --forceExit --verbose
```

**Screenshot được lưu tại:** `screenshots/jest/`

| File | Nội dung |
|------|----------|
| `01_homepage_full.png`  | Toàn bộ trang chủ |
| `02_navbar.png`         | Thanh điều hướng |
| `03_hero_section.png`   | Banner hero |
| `04_product_grid.png`   | Grid 6 cuốn sách |
| `05_search_sapiens.png` | Kết quả tìm "Sapiens" |
| `06_search_no_result.png` | Không tìm thấy kết quả |
| `07_cart_add_one.png`   | Thêm 1 sách vào giỏ |
| `08_cart_add_three.png` | Thêm 3 sách vào giỏ |
| `09_login_modal_open.png` | Modal đăng nhập |
| `10_login_fail.png`     | Đăng nhập thất bại |
| `11_login_success.png`  | Đăng nhập thành công |
| `12_newsletter_success.png` | Đăng ký email |

---

#### ▶ Mocha

```bash
# Cần server đang chạy
npx mocha tests/mocha/bookstore.test.js --timeout 30000
```

**Screenshot tại:** `screenshots/mocha/`

---

#### ▶ Cucumber

```bash
# Cần server đang chạy
npx cucumber-js
```

**Screenshot tại:** `screenshots/cucumber/`
**HTML Report tại:** `tests/reports/cucumber-report.html`

---

#### ▶ Chạy tất cả

```bash
# Terminal 1
node server.js

# Terminal 2
npm run test:jest
npm run test:mocha
npm run test:cucumber
```

---

## 🔑 TÀI KHOẢN DEMO

| Username   | Password      | Kết quả         |
|------------|---------------|-----------------|
| `testuser` | `password123` | ✅ Đăng nhập OK  |
| bất kỳ    | sai           | ❌ Hiện lỗi      |

---

## 🆔 CÁC ID QUAN TRỌNG TRÊN WEB

| ID Element           | Mô tả                              |
|----------------------|------------------------------------|
| `#navbar`            | Thanh điều hướng                   |
| `#search-input`      | Ô nhập từ khoá tìm kiếm            |
| `#search-btn`        | Nút tìm kiếm                       |
| `#cart-btn`          | Nút giỏ hàng                       |
| `#cart-count`        | Số lượng sản phẩm trong giỏ        |
| `#product-grid`      | Grid chứa tất cả sách              |
| `.book-card`         | Thẻ mỗi cuốn sách                  |
| `.add-to-cart`       | Nút thêm vào giỏ (mỗi sách)        |
| `[data-book-id]`     | Attribute ID sách (1–6)            |
| `[data-cat]`         | Attribute thể loại sách            |
| `.category-tag`      | Nút lọc thể loại                   |
| `#login-link`        | Link mở modal đăng nhập            |
| `#login-modal`       | Modal đăng nhập (có class `open`)  |
| `#username`          | Input tên đăng nhập                |
| `#password`          | Input mật khẩu                     |
| `#login-btn`         | Nút submit đăng nhập               |
| `#login-error`       | Thông báo lỗi đăng nhập            |
| `#login-success`     | Thông báo đăng nhập thành công     |
| `#close-modal`       | Nút đóng modal                     |
| `#newsletter`        | Section đăng ký bản tin            |
| `#newsletter-email`  | Input email đăng ký                |
| `#newsletter-submit` | Nút đăng ký                        |
| `#newsletter-message`| Thông báo kết quả đăng ký          |
| `#toast`             | Toast notification                 |
| `#hero`              | Khu vực hero banner                |
| `#hero-shop-btn`     | Nút "Mua ngay" trên hero           |

---

## 💡 LƯU Ý

- Nếu gặp lỗi `ECONNREFUSED`, hãy đảm bảo `node server.js` đang chạy
- Nếu Puppeteer không tìm thấy Chrome, chạy: `npx puppeteer browsers install chrome`
- Screenshots được tạo tự động mỗi lần chạy test (ghi đè file cũ)
