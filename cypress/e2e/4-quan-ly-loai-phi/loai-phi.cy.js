describe('MODULE 4: QUẢN LÝ LOẠI PHÍ (FEE TYPES)', () => {

  beforeEach(() => {
    cy.login('ketoan', '123456')
    cy.visit('/Index.php?controller=feetype&action=index')
  })

  it('TC01: Kiểm tra trang Quản lý Loại phí', () => {
    cy.get('table').should('be.visible')
  })

  it('TC02: Thêm một Khoản thu mới', () => {
    cy.contains('Thêm khoản thu').click()
    
    // Nhập tên khoản thu
    const feeName = 'Phí dã ngoại tháng ' + new Date().getMonth()
    cy.get('input[name="fee_name"]').type(feeName)
    
    // Nhập số tiền
    cy.get('input[name="amount"]').type('500000')

    // Chọn loại khoản thu (fee_category)
    cy.get('select[name="fee_category"]').select(1)

    cy.get('button[type="submit"]').click()
    
    // Quay lại danh sách và kiểm tra
    cy.url().should('include', 'controller=feetype')
    cy.contains(feeName).should('be.visible')
  })

})
