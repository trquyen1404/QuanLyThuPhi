describe('MODULE 1: XÁC THỰC (ĐĂNG NHẬP)', () => {

  // Trước mỗi test case, truy cập vào trang đăng nhập
  beforeEach(() => {
    // Đảm bảo phiên đăng nhập cũ (nếu có) bị xóa trước khi test đăng nhập mới
    cy.clearCookies()
    cy.clearLocalStorage()
    cy.visit('/Index.php?action=login')
  })

  it('TC01: Đăng nhập thất bại - Bỏ trống tài khoản và mật khẩu', () => {
    // Bấm thẳng nút đăng nhập mà không điền gì
    cy.get('button[type="submit"]').click()

    // Vì ô input có thuộc tính "required" của HTML5, trình duyệt sẽ tự chặn lại
    // Cypress mặc định check validation của trình duyệt, ta kiểm tra focus vẫn ở ô username
    cy.focused().should('have.attr', 'name', 'username')
  })

  it('TC02: Đăng nhập thất bại - Sai tài khoản hoặc mật khẩu', () => {
    // Nhập tài khoản không tồn tại
    cy.get('input[name="username"]').type('taikhoanma')
    cy.get('input[name="password"]').type('123456')
    cy.get('button[type="submit"]').click()

    // Chờ và kiểm tra thông báo lỗi xuất hiện (class alert-danger)
    cy.get('.alert-danger').should('be.visible')
                           .and('contain', 'User not found with username:') // Đã khớp với code DEBUG trong AuthController của bạn
  })

  it('TC03: Đăng nhập thành công với quyền Admin', () => {
    // Nhập tài khoản Admin thật
    cy.get('input[name="username"]').type('admin')
    cy.get('input[name="password"]').type('123456')
    cy.get('button[type="submit"]').click()

    // Sau khi đăng nhập thành công, hệ thống phải chuyển hướng (không còn ở trang login)
    cy.url().should('not.include', 'action=login')
    
    // Kiểm tra xem có hiển thị thanh menu hoặc thông báo chào mừng không
    // (Kiểm tra phần tử chung của file layout)
    cy.get('.navbar').should('be.visible')
  })

})
