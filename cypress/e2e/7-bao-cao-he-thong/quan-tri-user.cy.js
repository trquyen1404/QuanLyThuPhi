describe('MODULE 7B: QUẢN TRỊ NGƯỜI DÙNG (USERS)', () => {

  beforeEach(() => {
    cy.login('admin', '123456')
    cy.visit('/Index.php?controller=user&action=index')
  })

  it('TC01: Xem danh sách tài khoản', () => {
    cy.get('table').should('be.visible')
  })

  it('TC02: Thêm mới tài khoản thành công', () => {
    cy.contains('Thêm người dùng').click()
    
    // Gõ tài khoản mới
    const newUser = 'teacher_' + Date.now().toString().slice(-4)
    cy.get('input[name="username"]').type(newUser)
    cy.get('input[name="password"]').type('password123')
    cy.get('input[name="full_name"]').type('Giáo viên Test')
    
    // Chọn vai trò
    cy.get('select[name="role_id"]').select(1) // Chọn vai trò đầu tiên có giá trị (ví dụ: Admin hoặc Accountant)

    // Bấm Submit
    cy.get('button[type="submit"]').click()
    
    // Kiểm tra tạo thành công
    cy.url().should('include', 'controller=user')
    cy.contains(newUser).should('be.visible')
  })

})
