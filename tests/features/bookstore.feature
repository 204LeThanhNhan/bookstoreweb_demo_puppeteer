# tests/features/bookstore.feature
# ─────────────────────────────────────────────────────────────────────────────
# Feature: Nhà sách PageTurn – Cucumber BDD Tests
# Chạy lệnh: npm run test:cucumber
# Screenshot lưu tại: screenshots/cucumber/
# ─────────────────────────────────────────────────────────────────────────────

Feature: Nhà sách PageTurn – Kiểm thử chức năng

  Background:
    Given Tôi mở trang chủ nhà sách PageTurn

  # ── Trang chủ ──────────────────────────────────────────────────────────────
  Scenario: Kiểm tra tiêu đề trang chủ
    Then Trang có tiêu đề chứa "PageTurn"
    And Navbar hiển thị đầy đủ

  # ── Sản phẩm ───────────────────────────────────────────────────────────────
  Scenario: Hiển thị danh sách sách
    Then Tôi thấy đúng 6 cuốn sách trong grid
    And Mỗi sách có nút thêm vào giỏ

  # ── Giỏ hàng ───────────────────────────────────────────────────────────────
  Scenario: Thêm sách vào giỏ hàng
    When Tôi thêm sách "1" vào giỏ hàng
    Then Số lượng giỏ hàng tăng lên "1"
    And Toast thông báo xuất hiện

  Scenario: Thêm nhiều sách vào giỏ
    When Tôi thêm sách "1" vào giỏ hàng
    And Tôi thêm sách "2" vào giỏ hàng
    And Tôi thêm sách "3" vào giỏ hàng
    Then Số lượng giỏ hàng tăng lên "3"

  # ── Tìm kiếm ───────────────────────────────────────────────────────────────
  Scenario: Tìm kiếm sách theo tên
    When Tôi tìm kiếm "Sapiens"
    Then Chỉ hiện 1 kết quả tìm kiếm

  Scenario: Tìm kiếm từ không tồn tại
    When Tôi tìm kiếm "abcxyznotfound"
    Then Không có kết quả nào được hiển thị

  # ── Đăng nhập ──────────────────────────────────────────────────────────────
  Scenario: Đăng nhập với tài khoản hợp lệ
    When Tôi click nút đăng nhập
    And Tôi nhập username "testuser" và password "password123"
    And Tôi click submit đăng nhập
    Then Thông báo đăng nhập thành công hiển thị

  Scenario: Đăng nhập thất bại với sai mật khẩu
    When Tôi click nút đăng nhập
    And Tôi nhập username "testuser" và password "saimatkhau"
    And Tôi click submit đăng nhập
    Then Thông báo lỗi đăng nhập hiển thị

  # ── Newsletter ─────────────────────────────────────────────────────────────
  Scenario: Đăng ký nhận bản tin với email hợp lệ
    When Tôi đăng ký nhận bản tin với email "reader@example.com"
    Then Thông báo đăng ký thành công xuất hiện

  Scenario Outline: Lọc sách theo thể loại
    When Tôi lọc theo thể loại "<category>"
    Then Danh sách sách được lọc đúng

    Examples:
      | category    |
      | van-hoc     |
      | kinh-doanh  |
      | tam-ly      |
      | all         |
