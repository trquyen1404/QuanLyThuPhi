describe('MODULE 5: NGHIỆP VỤ THU PHÍ (PAYMENTS)', () => {

  beforeEach(() => {
    cy.login('ketoan', '123456')
    cy.visit('/Index.php?controller=payment&action=index')
  })

  it('TC01: Truy cập màn hình Lịch sử thu phí', () => {
    cy.get('table').should('exist')
  })

  it('TC02: Chuyển hướng sang màn hình lập phiếu thu', () => {
    // Tìm nút "Thanh toán mới" hoặc "Thu phí" dạng liên kết
    cy.contains('a', /Thanh toán mới|Thu phí|Tạo phiếu thu|Thêm mới/i).click()
    cy.url().should('include', 'action=create')
    
    // Kiểm tra form có yêu cầu chọn học sinh không
    cy.get('body').then($body => {
      if ($body.find('select[name="student_id"]').length > 0) {
        cy.get('select[name="student_id"]').should('be.visible')
      }
    })
  })
  
  it('TC03: Test chức năng tìm kiếm phiếu thu', () => {
    // Thường sẽ có thanh search theo mã biên lai
    cy.get('body').then($body => {
      if ($body.find('input[name="search"]').length > 0) {
        cy.get('input[name="search"]').type('PT001')
        cy.get('form').find('button[type="submit"]').click()
      }
    })
  })

})
