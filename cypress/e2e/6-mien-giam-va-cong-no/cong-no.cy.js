describe('MODULE 6B: CÔNG NỢ (DEBTS)', () => {

  beforeEach(() => {
    cy.login('ketoan', '123456')
    // Debt controller thường để chạy Batch (tạo nợ hàng loạt)
    cy.visit('/Index.php?controller=debt&action=createBatch')
  })

  it('TC01: Hiển thị giao diện tạo công nợ hàng loạt', () => {
    cy.get('form').should('be.visible')
    
    // Kiểm tra có các lựa chọn Khối/Lớp và Loại Phí
    cy.get('select').should('have.length.at.least', 1)
  })

})
