# Kế hoạch Viết Kiểm Thử Tự Động Toàn Dự Án Bằng Cypress

Dự án Quản Lý Thu Phí của bạn có quy mô rất lớn. Để đáp ứng yêu cầu "làm hết tất cả" của bạn một cách khoa học, chuyên nghiệp (đúng chuẩn đi làm thực tế và ăn điểm tuyệt đối khi nộp đồ án), mình đề xuất kế hoạch triển khai bộ Test Script chia thành các Module như sau:

## User Review Required

> [!WARNING]
> Vì số lượng test case rất lớn (ước tính > 20 kịch bản test), việc chạy toàn bộ có thể sẽ tạo ra nhiều dữ liệu rác (tạo thêm nhiều học sinh ảo, hóa đơn ảo) vào cơ sở dữ liệu (Database) hiện tại của bạn.
> 
> **Vui lòng xác nhận:** Bạn có đồng ý để Cypress tự động thêm mới / xóa dữ liệu thử nghiệm trên Database hiện tại không? (Khuyên dùng: Bạn nên có một bản backup của Database trước khi chạy).

## Open Questions

> [!IMPORTANT]
> 1. Tài khoản đăng nhập: Hiện tại mình đang dùng mặc định `cy.login('admin', '123456')`. Tài khoản này có quyền cao nhất (Admin) để thao tác tất cả tính năng đúng không?
> 2. Bạn muốn mình code và gửi toàn bộ file test cùng một lúc, hay chúng ta sẽ làm theo từng cụm (Ví dụ: Mình viết xong 3 file đầu, bạn chạy thử ok rồi mình viết tiếp 3 file tiếp theo)? *Đề xuất: Làm theo từng cụm để dễ gỡ lỗi.*

## Proposed Changes

Chúng ta sẽ xây dựng cấu trúc thư mục Cypress như sau trong `c:\Users\ADMIN\test-cypress\cypress\e2e\`:

### 1-auth (Xác thực)
- `[NEW]` [login.cy.js](file:///c:/Users/ADMIN/test-cypress/cypress/e2e/1-auth/login.cy.js): Kiểm tra đăng nhập (Bỏ trống form, Sai tài khoản, Sai mật khẩu, Đăng nhập thành công).

### 2-quan-ly-hoc-sinh (Students)
- `[MODIFY]` [them-hoc-sinh.cy.js](file:///c:/Users/ADMIN/test-cypress/cypress/e2e/quan-ly-hoc-sinh/them-hoc-sinh.cy.js): Chỉnh sửa lại toàn vẹn luồng (Thêm học sinh thiếu dữ liệu, Thêm học sinh thành công).
- `[NEW]` [tim-kiem-hoc-sinh.cy.js](file:///c:/Users/ADMIN/test-cypress/cypress/e2e/quan-ly-hoc-sinh/tim-kiem-hoc-sinh.cy.js): Tìm kiếm theo tên, theo mã học sinh.

### 3-quan-ly-lop-hoc (Classes)
- `[NEW]` [lop-hoc.cy.js](file:///c:/Users/ADMIN/test-cypress/cypress/e2e/3-quan-ly-lop-hoc/lop-hoc.cy.js): Thêm mới lớp, Cập nhật tên lớp.

### 4-quan-ly-loai-phi (Fee Types)
- `[NEW]` [loai-phi.cy.js](file:///c:/Users/ADMIN/test-cypress/cypress/e2e/4-quan-ly-loai-phi/loai-phi.cy.js): Tạo loại thu phí mới (VD: Thu tiền ăn).

### 5-nghiep-vu-thu-phi (Payments)
- `[NEW]` [thanh-toan.cy.js](file:///c:/Users/ADMIN/test-cypress/cypress/e2e/5-nghiep-vu-thu-phi/thanh-toan.cy.js): Lập phiếu thu tiền cho 1 học sinh cụ thể và In biên lai.

### 6-mien-giam-va-cong-no (Exemptions & Debts)
- `[NEW]` [mien-giam.cy.js](file:///c:/Users/ADMIN/test-cypress/cypress/e2e/6-mien-giam-va-cong-no/mien-giam.cy.js): Cấu hình chính sách giảm giá.
- `[NEW]` [cong-no.cy.js](file:///c:/Users/ADMIN/test-cypress/cypress/e2e/6-mien-giam-va-cong-no/cong-no.cy.js): Check xem tính năng nợ có hoạt động không.

### 7-bao-cao-he-thong (Reports & System)
- `[NEW]` [bao-cao.cy.js](file:///c:/Users/ADMIN/test-cypress/cypress/e2e/7-bao-cao-he-thong/bao-cao.cy.js): Vào trang báo cáo và test Export Excel.
- `[NEW]` [quan-tri-user.cy.js](file:///c:/Users/ADMIN/test-cypress/cypress/e2e/7-bao-cao-he-thong/quan-tri-user.cy.js): Thêm giáo viên/kế toán mới.

---

## Verification Plan

### Automated Tests
- Chạy lần lượt các nhóm module bằng lệnh `npx cypress run` hoặc giao diện Cypress.
- Đảm bảo tất cả các Test Case hiện màu Xanh (Passed).

### Manual Verification
- Bạn (người dùng) sẽ chạy thử trên máy của mình. Cần đảm bảo rằng các file test khi click vào đều không văng lỗi PHP hay Selector bị sai do thay đổi ID/Class trên mã HTML thực tế.
