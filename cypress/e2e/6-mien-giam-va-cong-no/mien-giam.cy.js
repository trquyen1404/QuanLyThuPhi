describe('MODULE 6A: MIỄN GIẢM (EXEMPTIONS)', () => {

  beforeEach(() => {
    cy.login('ketoan', '123456')
    cy.visit('/Index.php?controller=exemption&action=index')
  })

  it('TC01: Danh sách chính sách miễn giảm hiển thị đúng', () => {
    cy.get('table').should('be.visible')
  })

  it('TC02: Mở form thêm mới miễn giảm', () => {
    cy.contains('a', 'Thêm chính sách').click()
    cy.url().should('include', 'action=create')
  })

})
