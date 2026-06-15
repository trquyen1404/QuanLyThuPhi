describe('MODULE 7A: BÁO CÁO THỐNG KÊ (REPORTS)', () => {

  beforeEach(() => {
    cy.login('ketoan', '123456')
    cy.visit('/Index.php?controller=report&action=index')
  })

  it('TC01: Trang báo cáo tải thành công các số liệu', () => {
    // Báo cáo thường có các thẻ thống kê tổng quan (Dashboard cards)
    cy.get('.card').should('exist')
  })

  it('TC02: Giao diện chứa nút Xuất Excel', () => {
    cy.contains('a', 'Xuất Excel').should('exist')
  })

})
